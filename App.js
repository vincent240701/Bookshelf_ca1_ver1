import React from 'react';
import { useFonts } from 'expo-font';
import Navigation from "./Navigation.js";

const App = () => {
  // Load the custom Runethia font before showing the app
  const [fontsLoaded] = useFonts({
    'Runethia': require('./assets/fonts/Runethia.otf'),
  });

  if(!fontsLoaded) {
    return null;
  }

  return (
    <Navigation/>
  );
};

export default App;
