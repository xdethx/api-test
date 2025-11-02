import React, { useState } from "react";

export default function ShopierProducts({ 
  initialProducts = [], 
  initialCategories = [] 
}) {
  const [products] = useState(initialProducts);
  const [categories] = useState(initialCategories);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [showInStockOnly, setShowInStockOnly] = useState(true); // Varsayılan: sadece stokta olanlar

  // Ürünün stokta olup olmadığını kontrol eden helper function
  const isInStock = (product) => {
    // stockStatus kontrolü
    if (product.stockStatus === "outOfStock") {
      return false;
    }
    
    // stockQuantity kontrolü (0'dan büyük olmalı)
    if (product.stockQuantity !== undefined && product.stockQuantity <= 0) {
      return false;
    }
    
    return true;
  };

  // Filtreleme mantığı: Hem kategori hem stok durumuna göre
  const filteredProducts = products.filter((p) => {
    // Stok filtresi
    if (showInStockOnly && !isInStock(p)) {
      return false; // Stokta olmayanları filtrele
    }

    // Kategori filtresi
    if (!selectedCategory || selectedCategory === "") {
      return true; // Tümü seçiliyse tüm ürünleri göster
    }
    if (selectedCategory === "uncategorized") {
      // Kategorisiz ürünler: categories yok, boş array veya undefined
      return !p.categories || p.categories.length === 0;
    }
    // Seçili kategoriye ait ürünler
    return p.categories?.some((c) => String(c.id) === String(selectedCategory));
  });

  // Kategorisi olmayan ürün var mı kontrol et
  const hasUncategorized = products.some(
    (p) => !p.categories || p.categories.length === 0
  );

  return (
    <div className="shopier-wrapper">
      <h2 className="title">Shopier Ürünleri</h2>

      {/* Filtreler */}
      <div className="filter-section">
        {/* Kategori filtreleme */}
        <div className="filter-group">
          <label htmlFor="category" className="filter-label">
            Kategori:
          </label>
          <select
            id="category"
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="filter-select"
          >
            <option value="">Tümü</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.title}
              </option>
            ))}
            {hasUncategorized && (
              <option value="uncategorized">Kategorisiz</option>
            )}
          </select>
        </div>

        {/* Stok filtresi */}
        <div className="filter-group">
          <label className="checkbox-label">
            <input
              type="checkbox"
              checked={showInStockOnly}
              onChange={(e) => setShowInStockOnly(e.target.checked)}
              className="stock-checkbox"
            />
            <span className="checkbox-text">Sadece Stokta Olanlar</span>
          </label>
        </div>
      </div>

      {/* Ürün sayısı bilgisi */}
      <div className="product-count">
        {filteredProducts.length} ürün gösteriliyor
      </div>

      {/* Ürün kartları */}
      {filteredProducts.length === 0 ? (
        <div className="no-products">
          Seçili kategoriye ait ürün bulunamadı.
        </div>
      ) : (
        <div className="product-grid">
          {filteredProducts.map((product) => (
            <div key={product.id} className="product-card">
              {/* Ürün görseli */}
              {product.media?.length > 0 ? (
                <div className="product-image">
                  <img
                    src={product.media[0].url}
                    alt={product.title}
                    className="product-img"
                  />
                </div>
              ) : (
                <div className="product-image-placeholder">
                  Görsel Yok
                </div>
              )}

              <div className="product-info">
                <h3 className="product-title">{product.title}</h3>
                
                {/* Açıklama */}
                {product.description && (
                  <p className="product-description">
                    {product.description.length > 100
                      ? `${product.description.substring(0, 100)}...`
                      : product.description}
                  </p>
                )}

                {/* Fiyat */}
                <div className="product-price">
                  {product.priceData?.price
                    ? `${product.priceData.price} ₺`
                    : "Fiyat bilgisi yok"}
                </div>

                {/* Stok durumu */}
                <div className="product-stock">
                  {isInStock(product) ? (
                    <span className="stock-badge in-stock">✓ Stokta</span>
                  ) : (
                    <span className="stock-badge out-of-stock">✗ Stokta Yok</span>
                  )}
                  {product.stockQuantity !== undefined && (
                    <span className="stock-quantity">
                      (Stok: {product.stockQuantity})
                    </span>
                  )}
                </div>

                {/* Kategori bilgisi */}
                <div className="product-categories">
                  {product.categories?.length > 0 ? (
                    <span className="category-tag">
                      {product.categories.map((c) => c.title).join(", ")}
                    </span>
                  ) : (
                    <span className="category-tag uncategorized">Kategorisiz</span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
