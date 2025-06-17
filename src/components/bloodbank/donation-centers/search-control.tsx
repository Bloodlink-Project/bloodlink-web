import { useEffect, useMemo, useState } from 'react';
import { useMap } from 'react-leaflet';
import { OpenStreetMapProvider } from 'leaflet-geosearch';
import { TextInput, Loader, Paper, List, ThemeIcon } from '@mantine/core';
import { IconPointFilled } from '@tabler/icons-react';

interface SearchResult {
  x: number;
  y: number;
  label: string;
  raw: any;
}

const SearchControl = ({ onLocationSelect }) => {
  const map = useMap();
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResult[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const provider = useMemo(() => new OpenStreetMapProvider(), []);

  useEffect(() => {
    const search = async () => {
      if (query.length < 3) return;

      setIsLoading(true);
      try {
        const searchResults = await provider.search({ query });
        setResults(searchResults as SearchResult[]);
      } catch (error) {
        console.error('Search error:', error);
      } finally {
        setIsLoading(false);
      }
    };

    const debounceTimer = setTimeout(search, 500);
    return () => clearTimeout(debounceTimer);
  }, [provider, query]);

  const handleResultSelect = (result: SearchResult) => {
    setQuery(result.label);
    setResults([]);
    map.flyTo([result.y, result.x], 14);
    onLocationSelect(result.y, result.x);
  };

  return (
    <div className="absolute top-4 right-4 z-[1000] w-80">
      <TextInput
        placeholder="Search address"
        value={query}
        onChange={(e) => setQuery(e.currentTarget.value)}
        rightSection={isLoading ? <Loader size="sm" /> : null}
        classNames={{
          input: 'rounded-full shadow-lg border-gray-300',
        }}
        style={{
          zIndex: 1001,
        }}
      />

      {results.length > 0 && (
        <Paper className="mt-2 shadow-lg rounded-lg overflow-hidden" withBorder>
          <List
            spacing="sm"
            size="sm"
            center
            className="divide-y divide-gray-100"
          >
            {results.map((result, index) => (
              <List.Item
                key={index}
                onClick={() => handleResultSelect(result)}
                className="hover:bg-gray-50 cursor-pointer px-4 py-2"
                icon={
                  <ThemeIcon color="red" size={21} radius="xl">
                    <IconPointFilled size="1rem" />
                  </ThemeIcon>
                }
              >
                <div className="text-sm font-medium text-gray-900">
                  {result.label.split(', ').slice(0, 2).join(', ')}
                </div>
                <div className="text-xs text-gray-500">
                  {result.label.split(', ').slice(2).join(', ')}
                </div>
              </List.Item>
            ))}
          </List>
        </Paper>
      )}
    </div>
  );
};

export default SearchControl;
