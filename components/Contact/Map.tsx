// components/Map.js
// import { GoogleMap, LoadScript, Marker } from "@react-google-maps/api";

// const containerStyle = {
//   width: "100%",
//   height: "400px",
// };

// const center = {
//   lat: 37.7749, // Replace with desired latitude
//   lng: -122.4194, // Replace with desired longitude
// };

const Map = () => {
  return (
    <div style={{ 
      width: "100%", 
      height: "400px",
      position: "relative",
      overflow: "hidden"
    }}>
      <iframe
        src="https://www.google.com/maps/d/embed?mid=1c-M7dxKA9QXd39mcUc0zK3ZmKmY3hiY&ehbc=2E312F&noprof=1&ui=false"
        width="640"
        height="480"
        style={{
          position: "absolute",
          top: "-61px", 
          left: "0",
          width: "100%",
          height: "calc(100% + 50px)" 
        }}
        loading="lazy"
        allowFullScreen
      ></iframe>
    </div>
  );
};

export default Map;
