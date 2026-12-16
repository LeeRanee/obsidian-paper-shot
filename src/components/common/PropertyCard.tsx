import React, { type FC } from 'react';
import { type FrontMatterCache } from 'obsidian';

const INTERNAL_KEYS = new Set(['cssclasses', 'cssclass', 'position']);

export function isEmptyPropertyValue(value: unknown): boolean {
  if (value === null || value === undefined) {
    return true;
  }
  if (typeof value === 'string') {
    return value.trim() === '';
  }
  if (Array.isArray(value)) {
    return value.length === 0 || value.every(item => isEmptyPropertyValue(item));
  }
  if (typeof value === 'object') {
    return Object.keys(value as Record<string, unknown>).length === 0;
  }
  return false;
}

export function parsePropertyFields(fields?: string): string[] {
  if (!fields) {
    return [];
  }
  const seen = new Set<string>();
  const result: string[] = [];
  fields
    .split(/[,，\n]/)
    .map(item => item.trim())
    .filter(Boolean)
    .forEach(item => {
      const key = item.toLowerCase();
      if (!seen.has(key)) {
        seen.add(key);
        result.push(item);
      }
    });
  return result;
}

function isUrl(value: string) {
  return /^https?:\/\//i.test(value);
}

function formatWikilink(value: string) {
  const match = /^\[\[([^\]|]+)(?:\|([^\]]+))?]]$/.exec(value);
  return match ? (match[2] || match[1]) : value;
}

function isLongValue(value: unknown) {
  if (typeof value === 'string') {
    return isUrl(value) || formatWikilink(value).length > 36;
  }
  if (Array.isArray(value)) {
    return value.length > 3 || value.some(item => String(item).length > 24);
  }
  return false;
}

const PropertyValue: FC<{ value: unknown }> = ({ value }) => {
  if (Array.isArray(value)) {
    return (
      <div className='paper-shot-property-tags'>
        {value.map((item, index) => (
          <span className='paper-shot-property-tag' key={index}>
            {formatWikilink(String(item))}
          </span>
        ))}
      </div>
    );
  }

  if (typeof value === 'boolean') {
    return <span>{value ? '✓' : '✗'}</span>;
  }

  if (typeof value === 'string') {
    if (isUrl(value)) {
      return (
        <a className='paper-shot-property-link' href={value}>
          {value}
        </a>
      );
    }
    return <span>{formatWikilink(value)}</span>;
  }

  if (typeof value === 'object' && value !== null) {
    return <span>{JSON.stringify(value)}</span>;
  }

  return <span>{String(value)}</span>;
};

const PropertyCard: FC<{
  frontmatter: FrontMatterCache | undefined;
  config: ISettings['metadataCard'];
}> = ({ frontmatter, config }) => {
  if (!config?.enable || !frontmatter) {
    return null;
  }

  const fields = parsePropertyFields(config.fields);
  if (fields.length === 0) {
    return null;
  }

  const frontmatterKeys = Object.keys(frontmatter);
  const entries = fields
    .map(field => {
      const key = frontmatterKeys.find(item => item.toLowerCase() === field.toLowerCase());
      if (!key || INTERNAL_KEYS.has(key.toLowerCase())) {
        return null;
      }
      const value = frontmatter[key];
      if (isEmptyPropertyValue(value)) {
        return null;
      }
      return { key, value };
    })
    .filter((entry): entry is { key: string; value: unknown } => entry !== null);

  if (entries.length === 0) {
    return null;
  }

  const style = config.style || 'card';
  const position = config.position || 'top';

  return (
    <div
      className={`paper-shot-properties paper-shot-properties-${style} paper-shot-properties-${position}`}
    >
      {entries.map(({ key, value }) => (
        <div
          className={`paper-shot-property-item${isLongValue(value) ? ' is-wide' : ''}`}
          key={key}
          data-property-key={key}
        >
          <div className='paper-shot-property-label'>
            {key.replaceAll(/[_-]+/g, ' ')}
          </div>
          <div className='paper-shot-property-value'>
            <PropertyValue value={value} />
          </div>
        </div>
      ))}
    </div>
  );
};

export default PropertyCard;
