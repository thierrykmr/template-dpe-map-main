import { useState, useCallback } from "react";
import { Box, Flex, Heading, Text, Alert } from "@chakra-ui/react";
import { AddressSearch } from "./components/AddressSearch";
import { DPEMap } from "./components/DPEMap";
import { searchDPE } from "./services/api";
import type { DPE } from "./types/dpe";
import { DPEFilter } from "./components/DPEFilter";

function App() {
  const [dpes, setDpes] = useState<DPE[]>([]);
  const [center, setCenter] = useState<{ lat: number; lon: number } | null>(
    null
  );
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [hasSearched, setHasSearched] = useState(false);

  // Ajout d'un état pour la classe sélectionnée et l'adresse actuelle
  const [selectedGrade, setSelectedGrade] = useState<string>("");
  const [currentAddress, setCurrentAddress] = useState<string>("");

  const handleSearch = useCallback(async (address: string, grade: string="") => {
    setIsLoading(true);
    setError(null);
    setHasSearched(true);
    setCurrentAddress(address); // On stocke l'adresse pour pouvoir changer de filtre après

    try {
      const response = await searchDPE(address, 500, grade || undefined); // On passe la classe si elle est définie
      setDpes(response.results);
      setCenter(response.center);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Une erreur est survenue");
      setDpes([]);
    } finally {
      setIsLoading(false);
    }
  }, []);

  return (
    <Box minH="100vh" bg="gray.50">
      {/* Header */}
      <Box bg="blue.600" color="white" py={4} px={6} boxShadow="md">
        <Heading size="lg" fontWeight="bold">
          🏠 Visualisation des DPE
        </Heading>
        <Text fontSize="sm" mt={1} opacity={0.9}>
          Recherchez une adresse pour afficher les Diagnostics de Performance
          Énergétique
        </Text>
      </Box>

      {/* UNE SEULE BARRE DE RECHERCHE ET FILTRE REGROUPÉS */}
      <Flex 
        direction="column" 
        align="center" 
        py={6} 
        px={4} 
        bg="white" 
        borderBottom="1px solid" 
        borderColor="gray.200" 
        boxShadow="sm"
        gap={4} // Ajoute de l'espace entre la recherche et les boutons
      >
        {/* Ici on passe bien le selectedGrade actuel lors de la recherche initiale */}
        <AddressSearch 
          onSearch={(addr) => handleSearch(addr, selectedGrade)} 
          isLoading={isLoading} 
        />
  
        <DPEFilter 
          selectedGrade={selectedGrade} 
          onSelect={(grade) => {
            setSelectedGrade(grade);
            // Si une adresse a déjà été saisie, on relance la recherche immédiatement avec le nouveau filtre
            if (currentAddress) {
              handleSearch(currentAddress, grade);
            }
          }} 
        />
      </Flex>

      {/* Message d'erreur */}
      {error && (
        <Box px={4} py={2}>
          <Alert.Root status="error" borderRadius="md">
            <Alert.Indicator />
            <Alert.Title>{error}</Alert.Title>
          </Alert.Root>
        </Box>
      )}

      {/* Carte */}
      <Box height="calc(100vh - 180px)" p={4}>
        {!hasSearched && !center ? (
          <Flex
            height="100%"
            align="center"
            justify="center"
            bg="white"
            borderRadius="lg"
            boxShadow="md"
          >
            <Box textAlign="center" color="gray.500">
              <Text fontSize="4xl" mb={4}>
                🗺️
              </Text>
              <Text fontSize="lg">
                Entrez une adresse ci-dessus pour afficher les DPE sur la carte
              </Text>
            </Box>
          </Flex>
        ) : (
          <DPEMap dpes={dpes} center={center} />
        )}
      </Box>
    </Box>
  );
}

export default App;
