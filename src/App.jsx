import Carousel from './components/Carousel';
import carouselData from './data/carouselData';

export default function App() {
  return (
    <div className="mt-32 flex items-center justify-center">
      <Carousel data={carouselData} />
    </div>
  );
}
