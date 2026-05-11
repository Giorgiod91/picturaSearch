import { NextRequest, NextResponse } from "next/server";

async function getEbayToken(): Promise<string> {
  const appId = process.env.EBAY_APP_ID;
  const certId = process.env.EBAY_CERT_ID;

  if (!appId || !certId) {
    throw new Error("eBay API credentials not configured");
  }

  const credentials = Buffer.from(`${appId}:${certId}`).toString("base64");

  const res = await fetch(
    "https://api.ebay.com/identity/v1/oauth2/token",
    {
      method: "POST",
      headers: {
        Authorization: `Basic ${credentials}`,
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: "grant_type=client_credentials&scope=https%3A%2F%2Fapi.ebay.com%2Foauth%2Fapi_scope",
      next: { revalidate: 3600 },
    }
  );

  if (!res.ok) throw new Error("Failed to get eBay token");
  const data = await res.json();
  return data.access_token as string;
}

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const query = searchParams.get("q");
  const limit = Math.min(Number(searchParams.get("limit") ?? "20"), 50);

  if (!query || query.trim().length === 0) {
    return NextResponse.json({ error: "Query parameter 'q' is required" }, { status: 400 });
  }

  try {
    const token = await getEbayToken();

    const ebayRes = await fetch(
      `https://api.ebay.com/buy/browse/v1/item_summary/search?q=${encodeURIComponent(query)}&limit=${limit}&sort=price`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
          "X-EBAY-C-MARKETPLACE-ID": "EBAY_DE",
        },
      }
    );

    if (!ebayRes.ok) {
      const errText = await ebayRes.text();
      console.error("eBay API error:", errText);
      return NextResponse.json({ error: "eBay search failed", items: [] }, { status: 502 });
    }

    const data = await ebayRes.json();

    const items = (data.itemSummaries ?? []).map((item: Record<string, unknown>) => {
      const price = item.price as Record<string, string> | undefined;
      const image = item.image as Record<string, string> | undefined;
      const seller = item.seller as Record<string, string> | undefined;
      return {
        id: item.itemId,
        title: item.title,
        price: price?.value ? parseFloat(price.value) : null,
        currency: price?.currency ?? "EUR",
        image: image?.imageUrl ?? null,
        url: item.itemWebUrl,
        seller: seller?.username ?? null,
        condition: item.condition ?? null,
      };
    });

    return NextResponse.json({ items, total: data.total ?? items.length });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    return NextResponse.json({ error: message, items: [] }, { status: 500 });
  }
}
