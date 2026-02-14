
'use client';
import { useState } from 'react';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Input } from '../components/ui/Input';
import { Modal } from '../components/ui/Modal';
import { Navbar } from '../components/ui/Navbar';

function renderNode(node) {
  if (!node) return null;

  switch (node.type) {
    case 'Button':
      return <Button label={node.props?.label} />;
    case 'Input':
      return <Input placeholder={node.props?.placeholder} />;
    case 'Card':
      return (
        <Card>
          {node.children?.map((child, i) => (
            <div key={i} style={{ marginBottom: 10 }}>
              {renderNode(child)}
            </div>
          ))}
        </Card>
      );
    case 'Modal':
      return (
        <Modal>
          {node.children?.map((child, i) => (
            <div key={i} style={{ marginBottom: 10 }}>
              {renderNode(child)}
            </div>
          ))}
        </Modal>
      );
    case 'Navbar':
      return <Navbar title={node.props?.title} />;
    default:
      return null;
  }
}

export default function Page() {
  const [input, setInput] = useState('');
  const [ui, setUi] = useState(null);
  const [explanation, setExplanation] = useState('');
  const [versions, setVersions] = useState([]);

  async function generate() {
    const res = await fetch('/api/generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        prompt: input,
        currentUI: ui
      })
    });

    const data = await res.json();

    if (data.error) {
      setExplanation("Error: " + data.error);
      return;
    }

    if (data.ui) {
      const newVersions = [...versions, data.ui];
      setVersions(newVersions);
      setUi(data.ui);
      setExplanation(data.explanation);
    }
  }

  return (
    <div
      style={{
        display: 'flex',
        height: '100vh',
        fontFamily: 'Arial, sans-serif',
        background: '#f5f6f8',
        overflow: 'hidden'
      }}
    >
      {/* LEFT PANEL */}
      <div
        style={{
          width: '35%',
          padding: 24,
          borderRight: '1px solid #ddd',
          background: '#ffffff',
          overflowY: 'auto'
        }}
      >
        <h2 style={{ marginBottom: 20 }}>AI UI Generator</h2>

        <h4>Chat</h4>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Describe a UI..."
          style={{
            width: '100%',
            padding: 10,
            borderRadius: 6,
            border: '1px solid #ccc',
            marginBottom: 10
          }}
        />

        <button
          onClick={generate}
          style={{
            padding: '10px 16px',
            background: '#111',
            color: '#fff',
            border: 'none',
            borderRadius: 6,
            cursor: 'pointer',
            marginBottom: 20
          }}
        >
          Generate
        </button>

        <div>
          <h4>Explanation</h4>
          <div
            style={{
              background: '#f1f1f1',
              padding: 12,
              borderRadius: 6,
              fontSize: 14,
              lineHeight: 1.5,
              whiteSpace: 'pre-line'
            }}
          >
            {explanation || 'No explanation yet.'}
          </div>
        </div>

        <div style={{ marginTop: 20 }}>
          <h4>Versions</h4>
          {versions.map((version, i) => (
            <button
              key={i}
              onClick={() => setUi(version)}
              style={{
                marginRight: 8,
                marginBottom: 8,
                padding: '6px 10px',
                borderRadius: 6,
                border: '1px solid #ccc',
                background: '#fff',
                cursor: 'pointer'
              }}
            >
              v{i + 1}
            </button>
          ))}
        </div>
      </div>

      {/* RIGHT PANEL */}
      <div
        style={{
          width: '65%',
          padding: 30,
          display: 'flex',
          flexDirection: 'column',
          gap: 20,
          overflowY: 'auto'
        }}
      >
        <div>
          <h3>Code</h3>
          <pre
            style={{
              background: "#111",
              color: "#0f0",
              padding: 15,
              borderRadius: 8,
              height: 220,
              overflow: "auto",
              fontSize: 13
            }}
          >
            {JSON.stringify(ui, null, 2)}
          </pre>
        </div>

        <div style={{ flex: 1 }}>
          <h3>Preview</h3>
          <div
            style={{
              background: '#fff',
              borderRadius: 10,
              padding: 40,
              minHeight: 400,
              maxWidth: 500,
              margin: '0 auto',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 4px 12px rgba(0,0,0,0.08)'
            }}
          >
            {renderNode(ui)}
          </div>
        </div>
      </div>
    </div>
  );
}
