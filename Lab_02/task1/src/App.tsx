import React from 'react';
import './style.css';
import { FragmentLayout } from './FragmentLayout';
import { FragmentWithList } from './FragmentWithList';

function App() {
  return (
    <>
      <FragmentLayout />
      <hr />
      <FragmentWithList />
    </>
  );
}

export default App;

