import records from "./projects.json";
import cities from "./cities.json";

interface City {
  id: number;
  name: string;
  x: number;
  y: number;
  above?: boolean;
}

interface ProjectRecord {
  id: number;
  title: string;
  customer: string;
  cityId: number | null;
  locality?: string;
  description: string;
  kind: string;
  scope: string;
  dates: string;
  share: string;
  article?: string;
}

export interface Project extends ProjectRecord {
  point: City | undefined;
  location: string;
}

const points: City[] = cities;
const data: ProjectRecord[] = records;

// cityId связывает проект с точкой карты, locality уточняет место работ.
export const projects: Project[] = data.map((project) => {
  const point = points.find((city) => city.id === project.cityId);
  const location = [point?.name, project.locality].filter(Boolean).join(" · ");
  return { ...project, point, location };
});

// Проекты без действующей точки остаются в списке и поиске.
export const mapped = projects.filter((project) => project.point);
export const markers = points
  .map((point) => ({
    ...point,
    group: mapped.filter((project) => project.cityId === point.id),
  }))
  .filter((marker) => marker.group.length > 0);
