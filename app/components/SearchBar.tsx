// ============================================================
//  SearchBar.tsx
//  Input field and search button.
//  Receives the search handler from the parent (page.tsx)
// ============================================================

interface SearchBarProps {
  query: string;
  onQueryChange: (value: string) => void;
  onSearch: () => void;
}

export default function SearchBar({ query, onQueryChange, onSearch }: SearchBarProps) {
  
  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Enter') onSearch();
  }

  return (
    <div style={{ display: 'flex', gap: '8px', marginBottom: '32px' }}>
      <input
        type="text"
        value={query}
        onChange={(e) => onQueryChange(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Search movies or series..."
        style={{
          flex: 1,
          padding: '10px 14px',
          fontSize: '15px',
          borderRadius: '8px',
          border: '1px solid #333',
          background: '#1a1a1a',
          color: '#f0f0f0',
          outline: 'none',
        }}
      />
      <button
        onClick={onSearch}
        style={{
          padding: '10px 20px',
          fontSize: '15px',
          borderRadius: '8px',
          border: 'none',
          background: '#e50914',
          color: '#fff',
          cursor: 'pointer',
        }}
      >
        Search
      </button>
    </div>
  );
}