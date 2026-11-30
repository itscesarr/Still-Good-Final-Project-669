export type MapItem = {
  id: string;
  type: 'meal' | 'ingredient' | 'resource';
  title: string;
  subtitle: string;
  coordinate: { latitude: number; longitude: number };
  author?: string;
  postId?: string;
  action: string;
};

export const mapItems: MapItem[] = [
  { id: 'mint', type: 'ingredient', title: 'Fresh garden mint', subtitle: 'Nora · Kerrytown Farmers Market', coordinate: { latitude: 42.2917, longitude: -83.7487 }, author: 'Nora', postId: 'garden-mint', action: 'Message Nora' },
  { id: 'toast', type: 'meal', title: 'Tomato toast for two', subtitle: 'Eli is cooking nearby', coordinate: { latitude: 42.2809, longitude: -83.7436 }, author: 'Eli', postId: 'tomato-toast', action: 'Ask Eli about it' },
  { id: 'lemons', type: 'ingredient', title: 'Three extra lemons', subtitle: 'Maya · West Park entrance', coordinate: { latitude: 42.2804, longitude: -83.7608 }, author: 'Maya', postId: 'lemons', action: 'Message Maya' },
  { id: 'food-gatherers', type: 'resource', title: 'Food Gatherers Community Kitchen', subtitle: 'Prepared meals and food-pantry support', coordinate: { latitude: 42.2728, longitude: -83.7383 }, action: 'See hours' },
  { id: 'shelter', type: 'resource', title: 'Delonis Center', subtitle: 'Meals, shelter, and essential services', coordinate: { latitude: 42.2721, longitude: -83.7334 }, action: 'See services' },
];

export const initialRegion = { latitude: 42.2818, longitude: -83.7487, latitudeDelta: 0.035, longitudeDelta: 0.035 };
