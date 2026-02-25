import React from 'react';

export type Item = {
  id: number;
  name: string;
};

const items: Item[] = [
  { id: 1, name: 'Apple' },
  { id: 2, name: 'Banana' },
  { id: 3, name: 'Cherry' },
];

export function ItemList() {
  return (
    <ul>
      {items.map((item) => (
        <li key={item.id}>{item.id}. {item.name}</li>
      ))}
    </ul>
  );
}

export const itemsData = items;

