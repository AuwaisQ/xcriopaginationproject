import React from 'react';
import { Eye, Heart, Database } from 'lucide-react';

export const DataGrid = ({ items = [] }) => {
  if (items.length === 0) {
    return (
      <div className="empty-state">
        <Database size={48} className="empty-icon animate-pulse" />
        <h3>No Digital Collectibles Found</h3>
        <p style={{ marginTop: '8px', opacity: 0.7 }}>
          Try adjusting your search filters or clearing the active search query.
        </p>
      </div>
    );
  }

  return (
    <div className="catalog-grid" role="grid" aria-label="Digital Collectibles Catalog">
      {items.map((item, index) => {
        // Compute animation delay to stagger cards entry elegantly
        const animationDelay = `${(index % 8) * 0.05}s`;

        return (
          <article 
            key={item.id} 
            className="art-card" 
            style={{ animationDelay }}
          >
            {/* Card Visual Header */}
            <div className="card-img-wrapper">
              <img 
                src={item.image} 
                alt={item.title} 
                className="card-img" 
                loading="lazy"
              />
              <span className={`card-badge ${item.rarity.toLowerCase()}`}>
                {item.rarity}
              </span>
            </div>

            {/* Card Information */}
            <div className="card-info">
              <div className="card-meta-top">
                <span className="card-category">{item.category}</span>
                <span className="card-creator">by {item.creator.split(' ')[0]}</span>
              </div>
              
              <h3 className="card-title" title={item.title}>
                {item.title}
              </h3>
              
              <div className="card-divider"></div>
              
              <div className="card-footer">
                <div>
                  <div className="card-price-label">Price</div>
                  <div className="card-price-val">{item.price} ETH</div>
                </div>
                
                <div className="card-stats">
                  <div className="card-stat-item" title="Views">
                    <Eye size={12} />
                    <span>{(item.views / 1000).toFixed(1)}k</span>
                  </div>
                  <div className="card-stat-item" title="Likes">
                    <Heart size={12} style={{ fill: '#ff4b82', color: '#ff4b82' }} />
                    <span>{item.likes}</span>
                  </div>
                </div>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
};
