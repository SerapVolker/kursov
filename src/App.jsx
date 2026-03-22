import MainPage from './Pages/MainPage';
import Header from './Component/Header';
import Restaurant from './Pages/Restaurant';
import Menu from './Pages/Menu';
import News from './Pages/News';
import Contact from './Pages/Contact';
import GoogleMapComponent from './Component/GoogleMapComponent';
import Buttons from './Component/Buttons';

function App() {
  return (
    <div>
      <Header />
      
      {/* Секция MainPage с ID */}
      <section id="main">
        <MainPage />
      </section>
      
      {/* Секция Restaurant с ID */}
      <section id="restaurant">
        <Restaurant />
      </section>
      
      {/* Секция Menu с ID */}
      <section id="menu">
        <Menu />
      </section>
      
      {/* Секция News с ID */}
      <section id="news">
        <News />
      </section>
      
      {/* Секция Contact с ID */}
      <section id="contacts">
        <Contact />
      </section>
      
      <GoogleMapComponent />
      <Buttons />
    </div>
  );
}

export default App;