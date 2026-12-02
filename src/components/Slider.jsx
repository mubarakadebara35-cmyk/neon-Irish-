import Carousel from 'react-bootstrap/Carousel';
import image1 from "../assets/slider/image1.jpg"
import image2 from "../assets/slider/image2.jpeg"
import image3 from "../assets/slider/image3.webp"
import image4 from "../assets/slider/image4.webp"
import image5 from "../assets/slider/image5.webp"
import image6 from "../assets/slider/image6.webp"
import image7 from "../assets/slider/image7.webp"
import image8 from "../assets/slider/image8.webp"
import image9 from "../assets/slider/image9.webp"


function Slider() {
  return (
    <Carousel>

 <Carousel.Item>
  <img src={image1} alt="" />
      </Carousel.Item>

      <Carousel.Item>
  <img src={image2} alt="" />
      </Carousel.Item>

      <Carousel.Item>
<img src={image3} alt="" />
      </Carousel.Item>

      <Carousel.Item>
       <img src={image4} alt="" />
      </Carousel.Item>

       <Carousel.Item>
  <img src={image5} alt="" />
      </Carousel.Item>

       <Carousel.Item>
  <img src={image6} alt="" />
      </Carousel.Item>

 <Carousel.Item>
  <img src={image7} alt="" />
      </Carousel.Item>

 <Carousel.Item>
  <img src={image8} alt="" />
      </Carousel.Item>

 <Carousel.Item>
  <img src={image9} alt="" />
      </Carousel.Item>

    </Carousel>
  );
}

export default Slider;