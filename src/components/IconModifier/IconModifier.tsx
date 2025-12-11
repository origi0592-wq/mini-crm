import React, { useState } from 'react';
import type { IconType, CategoryIconConfig } from '../../types';
import { CategoryIcon } from '../CategoryIcon';
import './IconModifier.css';

interface IconModifierProps {
  initialConfig?: CategoryIconConfig;
  onChange: (config: CategoryIconConfig) => void;
  categoryName?: string;
}

const availableIcons: IconType[] = [
  'shopping-cart',
  'user',
  'settings',
  'home',
  'star',
  'heart',
  'folder',
  'tag',
  'box',
  'tool',
  'cpu',
  'monitor',
  'headphones',
  'camera',
  'phone',
];

const colorPresets = [
  '#ffffff',
  '#1a1a2e',
  '#e94560',
  '#0f3460',
  '#16213e',
  '#00b4d8',
  '#06d6a0',
  '#ffd166',
  '#ef476f',
  '#118ab2',
];

const backgroundPresets = [
  '#e3f2fd',
  '#fce4ec',
  '#e8f5e9',
  '#fff3e0',
  '#f3e5f5',
  '#e0f7fa',
  '#fffde7',
  '#fbe9e7',
  '#1a1a2e',
  '#0f3460',
];

const defaultConfig: CategoryIconConfig = {
  icon: 'folder',
  color: '#1a1a2e',
  backgroundColor: '#e3f2fd',
  size: 'medium',
};

export const IconModifier: React.FC<IconModifierProps> = ({
  initialConfig = defaultConfig,
  onChange,
  categoryName = 'Category',
}) => {
  const [config, setConfig] = useState<CategoryIconConfig>(initialConfig);

  const updateConfig = (updates: Partial<CategoryIconConfig>) => {
    const newConfig = { ...config, ...updates };
    setConfig(newConfig);
    onChange(newConfig);
  };

  return (
    <div className="icon-modifier">
      <h3 className="icon-modifier__title">Icon Modifier for {categoryName}</h3>
      
      <div className="icon-modifier__preview">
        <h4>Preview</h4>
        <div className="icon-modifier__preview-container">
          <CategoryIcon config={config} />
          <CategoryIcon config={{ ...config, size: 'small' }} />
          <CategoryIcon config={{ ...config, size: 'large' }} />
        </div>
      </div>

      <div className="icon-modifier__section">
        <h4>Select Icon</h4>
        <div className="icon-modifier__icon-grid">
          {availableIcons.map((icon) => (
            <button
              key={icon}
              className={`icon-modifier__icon-btn ${config.icon === icon ? 'icon-modifier__icon-btn--selected' : ''}`}
              onClick={() => updateConfig({ icon })}
              title={icon}
            >
              <CategoryIcon
                config={{
                  icon,
                  color: config.icon === icon ? config.color : '#666',
                  backgroundColor: config.icon === icon ? config.backgroundColor : '#f0f0f0',
                  size: 'small',
                }}
              />
              <span className="icon-modifier__icon-label">{icon}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="icon-modifier__section">
        <h4>Icon Color</h4>
        <div className="icon-modifier__color-picker">
          {colorPresets.map((color) => (
            <button
              key={color}
              className={`icon-modifier__color-btn ${config.color === color ? 'icon-modifier__color-btn--selected' : ''}`}
              style={{ backgroundColor: color }}
              onClick={() => updateConfig({ color })}
              title={color}
            />
          ))}
          <input
            type="color"
            value={config.color}
            onChange={(e) => updateConfig({ color: e.target.value })}
            className="icon-modifier__color-input"
            title="Custom color"
          />
        </div>
      </div>

      <div className="icon-modifier__section">
        <h4>Background Color</h4>
        <div className="icon-modifier__color-picker">
          {backgroundPresets.map((color) => (
            <button
              key={color}
              className={`icon-modifier__color-btn ${config.backgroundColor === color ? 'icon-modifier__color-btn--selected' : ''}`}
              style={{ backgroundColor: color }}
              onClick={() => updateConfig({ backgroundColor: color })}
              title={color}
            />
          ))}
          <input
            type="color"
            value={config.backgroundColor}
            onChange={(e) => updateConfig({ backgroundColor: e.target.value })}
            className="icon-modifier__color-input"
            title="Custom background"
          />
        </div>
      </div>

      <div className="icon-modifier__section">
        <h4>Size</h4>
        <div className="icon-modifier__size-selector">
          {(['small', 'medium', 'large'] as const).map((size) => (
            <button
              key={size}
              className={`icon-modifier__size-btn ${config.size === size ? 'icon-modifier__size-btn--selected' : ''}`}
              onClick={() => updateConfig({ size })}
            >
              {size.charAt(0).toUpperCase() + size.slice(1)}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default IconModifier;
