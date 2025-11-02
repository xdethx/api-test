const API_URL = "https://api.shopier.com/v1/products";
const TOKEN = import.meta.env.SHOPIER_TOKEN;

/**
 * Shopier'den tüm ürünleri çeker (limit: 50, pagination ile)
 */
export async function fetchAllProducts({ dateStart, dateEnd, productType, stockStatus } = {}) {
  let allProducts = [];
  let page = 1;
  const limit = 50; // API maksimum limiti

  while (true) {
    const params = new URLSearchParams({
      limit,
      page,
      sort: "dateDesc",
    });

    if (dateStart) params.append("dateStart", dateStart);
    if (dateEnd) params.append("dateEnd", dateEnd);
    if (productType) params.append("productType", productType);
    if (stockStatus) params.append("stockStatus", stockStatus);

    const res = await fetch(`${API_URL}?${params.toString()}`, {
      method: "GET",
      headers: {
        accept: "application/json",
        authorization: `Bearer ${TOKEN}`,
      },
    });

    if (!res.ok) {
      console.error("Shopier fetch hatası:", res.status, await res.text());
      break;
    }

    const data = await res.json();
    if (data.length === 0) break;

    allProducts.push(...data);
    page += 1;
  }

  return allProducts;
}

export async function fetchCategories() {
  const res = await fetch(`https://api.shopier.com/v1/categories?limit=50&page=1&sort=asc`, {
    headers: {
      Accept: "application/json",
      Authorization: `Bearer ${TOKEN}`,
    },
  });
  const data = await res.json();
  return data;
}