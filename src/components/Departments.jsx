import CarouselModule from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";

// react-multi-carousel ships CommonJS only (`exports.default = Carousel`).
// Depending on the bundler's CJS interop the default import is either the
// component or the whole `exports` object, so unwrap it explicitly.
const Carousel = CarouselModule.default ?? CarouselModule;

const departmentsArray = [
  { name: "Cardiology", imageUrl: "/departments/cardio.jpg" },
  { name: "Neurology", imageUrl: "/departments/neuro.jpg" },
  { name: "Orthopedics", imageUrl: "/departments/ortho.jpg" },
  { name: "Pediatrics", imageUrl: "/departments/pedia.jpg" },
  { name: "Oncology", imageUrl: "/departments/onco.jpg" },
  // FIX: was a relative path ("departments/...") in the original.
  { name: "Gynecology", imageUrl: "/departments/gynecology & obstetrics.jpg" },
  { name: "Gastroenterology", imageUrl: "/departments/Gastroenterology.jpg" },
  { name: "Endocrinology", imageUrl: "/departments/Endocrinology.webp" },
  { name: "Pulmonology", imageUrl: "/departments/Pulmonology.png" },
  { name: "Nephrology", imageUrl: "/departments/Nephrology.jpg" },
  { name: "Rheumatology", imageUrl: "/departments/Rheumatology.jpeg" },
  {
    name: "Infectious Diseases",
    imageUrl: "/departments/Infectious Diseases.png",
  },
  { name: "Urology", imageUrl: "/departments/Urology.jpg" },
  { name: "Ophthalmology", imageUrl: "/departments/Ophthalmology.jpg" },
  { name: "Plastic Surgery", imageUrl: "/departments/Plastic Surgery.jpg" },
  { name: "Vascular Surgery", imageUrl: "/departments/Vascular Surgery.jpg" },
  { name: "Geriatrics", imageUrl: "/departments/Geriatrics.jpg" },
  {
    name: "Allergy & Immunology",
    imageUrl: "/departments/Allergy & Immunology.jpg",
  },
  { name: "Psychiatry", imageUrl: "/departments/Psychiatry.jpg" },
  { name: "Radiology", imageUrl: "/departments/radio.jpg" },
  { name: "Physical Therapy", imageUrl: "/departments/Physical Therapy.webp" },
  { name: "Dermatology", imageUrl: "/departments/derma.jpg" },
  { name: "ENT", imageUrl: "/departments/ent.jpg" },
];

const responsive = {
  extraLarge: {
    breakpoint: { max: 3000, min: 1324 },
    items: 4,
    slidesToSlide: 1,
  },
  large: {
    breakpoint: { max: 1324, min: 1005 },
    items: 3,
    slidesToSlide: 1,
  },
  medium: {
    breakpoint: { max: 1005, min: 700 },
    items: 2,
    slidesToSlide: 1,
  },
  small: {
    breakpoint: { max: 700, min: 0 },
    items: 1,
    slidesToSlide: 1,
  },
};

const Departments = () => {
  return (
    <div className="container departments">
      <h2>Departments</h2>
      <Carousel
        responsive={responsive}
        removeArrowOnDeviceType={["tablet", "mobile"]}
      >
        {departmentsArray.map((depart) => (
          <div key={depart.name} className="card">
            <div className="depart-name">{depart.name}</div>
            <img src={depart.imageUrl} alt={depart.name} loading="lazy" />
          </div>
        ))}
      </Carousel>
    </div>
  );
};

export default Departments;
