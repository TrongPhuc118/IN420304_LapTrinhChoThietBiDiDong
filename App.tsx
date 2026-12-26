import { NavigationContainer } from '@react-navigation/native';
import { FavoritesProvider } from './context/FavoritesContext';
import AppNavigator from './navigation/AppNavigator';
import { BookingsProvider } from './context/BookingsContext';


export default function App() {
  return (
    <FavoritesProvider>
      <BookingsProvider>
        <NavigationContainer>
          <AppNavigator />
        </NavigationContainer>
      </BookingsProvider>
    </FavoritesProvider>
  );
}
