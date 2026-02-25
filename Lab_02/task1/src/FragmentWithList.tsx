import React from 'react';
import { ItemList, itemsData } from './ItemList';

export function FragmentWithList() {
  const total = itemsData.length;

  return (
    <>
      <h2>My Items</h2>
      <ItemList />
      <p>Total: {total} items</p>
    </>
  );
}

