import React, { useState, useCallback } from 'react';
import type { ProductPart, ProductPartGroup, AssembledProduct } from '../../types';
import { CategoryIcon } from '../CategoryIcon';
import './ProductBuilder.css';

interface ProductBuilderProps {
  partGroups: ProductPartGroup[];
  onProductAssembled: (product: AssembledProduct) => void;
}

export const ProductBuilder: React.FC<ProductBuilderProps> = ({
  partGroups,
  onProductAssembled,
}) => {
  const [selectedParts, setSelectedParts] = useState<Map<string, ProductPart[]>>(new Map());
  const [productName, setProductName] = useState('');

  const handlePartSelection = useCallback((groupId: string, part: ProductPart, group: ProductPartGroup) => {
    setSelectedParts((prev) => {
      const newMap = new Map(prev);
      const currentParts = newMap.get(groupId) || [];
      
      const isSelected = currentParts.some((p) => p.id === part.id);
      
      if (isSelected) {
        // Deselect the part
        newMap.set(groupId, currentParts.filter((p) => p.id !== part.id));
      } else {
        // Check if we can add more parts based on maxSelection
        if (currentParts.length < group.maxSelection) {
          newMap.set(groupId, [...currentParts, part]);
        } else if (group.maxSelection === 1) {
          // If max is 1, replace the selection
          newMap.set(groupId, [part]);
        }
      }
      
      return newMap;
    });
  }, []);

  const isPartSelected = useCallback((groupId: string, partId: string): boolean => {
    const parts = selectedParts.get(groupId) || [];
    return parts.some((p) => p.id === partId);
  }, [selectedParts]);

  const calculateTotalPrice = useCallback((): number => {
    let total = 0;
    selectedParts.forEach((parts) => {
      parts.forEach((part) => {
        total += part.price;
      });
    });
    return total;
  }, [selectedParts]);

  const getAllSelectedParts = useCallback((): ProductPart[] => {
    const allParts: ProductPart[] = [];
    selectedParts.forEach((parts) => {
      allParts.push(...parts);
    });
    return allParts;
  }, [selectedParts]);

  const canAssemble = useCallback((): boolean => {
    // Check if all required groups have at least minSelection parts
    for (const group of partGroups) {
      const parts = selectedParts.get(group.id) || [];
      if (parts.length < group.minSelection) {
        return false;
      }
    }
    return productName.trim().length > 0;
  }, [partGroups, selectedParts, productName]);

  const handleAssemble = useCallback(() => {
    if (!canAssemble()) return;

    const assembledProduct: AssembledProduct = {
      id: `product-${Date.now()}`,
      name: productName,
      selectedParts: getAllSelectedParts(),
      totalPrice: calculateTotalPrice(),
      createdAt: new Date(),
    };

    onProductAssembled(assembledProduct);
    
    // Reset the builder
    setSelectedParts(new Map());
    setProductName('');
  }, [canAssemble, productName, getAllSelectedParts, calculateTotalPrice, onProductAssembled]);

  const getGroupSelectionStatus = (group: ProductPartGroup): string => {
    const parts = selectedParts.get(group.id) || [];
    const count = parts.length;
    
    if (group.minSelection === group.maxSelection) {
      return `Select exactly ${group.minSelection}`;
    }
    if (group.minSelection > 0) {
      return `Select ${group.minSelection}-${group.maxSelection} (${count} selected)`;
    }
    return `Select up to ${group.maxSelection} (${count} selected)`;
  };

  return (
    <div className="product-builder">
      <h2 className="product-builder__title">Assemble Your Product</h2>
      
      <div className="product-builder__name-input">
        <label htmlFor="product-name">Product Name</label>
        <input
          id="product-name"
          type="text"
          value={productName}
          onChange={(e) => setProductName(e.target.value)}
          placeholder="Enter a name for your custom product"
        />
      </div>

      <div className="product-builder__groups">
        {partGroups.map((group) => (
          <div key={group.id} className="product-builder__group">
            <div className="product-builder__group-header">
              <h3>{group.name}</h3>
              <span className="product-builder__group-status">
                {getGroupSelectionStatus(group)}
              </span>
            </div>
            
            <div className="product-builder__parts">
              {group.parts.map((part) => (
                <div
                  key={part.id}
                  className={`product-builder__part ${isPartSelected(group.id, part.id) ? 'product-builder__part--selected' : ''}`}
                  onClick={() => handlePartSelection(group.id, part, group)}
                >
                  <CategoryIcon config={part.iconConfig} />
                  <div className="product-builder__part-info">
                    <h4>{part.name}</h4>
                    <p>{part.description}</p>
                    <span className="product-builder__part-price">
                      ${part.price.toFixed(2)}
                    </span>
                  </div>
                  {isPartSelected(group.id, part.id) && (
                    <div className="product-builder__part-check">✓</div>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="product-builder__summary">
        <div className="product-builder__summary-info">
          <span>Total Price:</span>
          <span className="product-builder__total-price">
            ${calculateTotalPrice().toFixed(2)}
          </span>
        </div>
        <button
          className="product-builder__assemble-btn"
          disabled={!canAssemble()}
          onClick={handleAssemble}
        >
          Assemble Product
        </button>
      </div>
    </div>
  );
};

export default ProductBuilder;
