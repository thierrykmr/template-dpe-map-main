import { HStack, Button, Text, Box } from "@chakra-ui/react";
import type { ClasseEnergetique } from "../types/dpe";

interface DPEFilterProps {
  selectedGrade: string;
  onSelect: (grade: string) => void;
}

const GRADES: ClasseEnergetique[] = ['A', 'B', 'C', 'D', 'E', 'F', 'G'];

export function DPEFilter({ selectedGrade, onSelect }: DPEFilterProps) {
  return (
    <Box mt={4} w="100%" maxW="600px">
      <HStack gap={2} justify="center">
        <Text fontSize="sm" fontWeight="medium" mr={2}>Filtrer par classe :</Text>
        <Button 
          size="sm" 
          variant={selectedGrade === "" ? "solid" : "outline"}
          onClick={() => onSelect("")}
          colorScheme="blue"
        >
          Toutes
        </Button>
        {GRADES.map((grade) => (
          <Button
            key={grade}
            size="sm"
            variant={selectedGrade === grade ? "solid" : "outline"}
            colorScheme={grade === 'G' || grade === 'F' ? "red" : "green"}
            onClick={() => onSelect(grade)}
          >
            {grade}
          </Button>
        ))}
      </HStack>
    </Box>
  );
}