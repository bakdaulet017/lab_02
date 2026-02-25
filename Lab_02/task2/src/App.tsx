import React from 'react';
import './style.css';
import { Section } from './Section';
import { ProductList } from './ProductList';
import { Card } from './Card';

function App() {
  return (
    <>
      <Section title="Products">
        <ProductList />
      </Section>

      <Section title="Extra Cards">
        <Card title="First card">
          <p>This is the body of the first card.</p>
        </Card>

        <Card title="Second card" className="highlight">
          <p>Another card with different content.</p>
        </Card>
      </Section>
    </>
  );
}

export default App;

