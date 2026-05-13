import styles from "./Scope.module.scss";
// import search from "../../public/scope/search.png";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { useEffect, useState } from "react";
import UXDesign from "./UXDesign/UXDesign";
import { LuMinus, LuPlus } from "react-icons/lu";

function Scope() {
  const [name, setName] = useState("All");
  const [open, setOpen] = useState(true);
  const [open1, setOpen1] = useState(false);
  const [searchValue, setSearchValue] = useState<any>("");
  const settings = {
    dots: true,
    arrows: false,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: false,
    autoplaySpeed: 3000,
  };

  const catName = [
    {
      name: "All",
    },
    // {
    //   name: "Ux Design",
    // },
    {
      name: "Ui Design",
    },
    {
      name: "Graphic Design",
    },
    {
      name: "Video & Animation",
    },
    {
      name: "Development",
    },
    {
      name: "Maintenance",
    },
    {
      name: "SEO",
    },
    {
      name: "Hosting",
    },
  ];

  const catName1 = [
    {
      name: "Website",
    },
    {
      name: "Funnels",
    },
    {
      name: "Marketplace",
    },
    {
      name: "Portal",
    },
    {
      name: "Directory Site",
    },
  ];

  return (
    <div className={styles.main}>
      <h1 style={{ display: "none" }}>10turtle Scope</h1>
      <div className={styles.scopes}>
        <div className={styles.scope_container}>
          <div className={styles.menu_heading}>
            <div className={styles.stick}>
              <div className={styles.mainSec}>
                <div
                  className={styles.flexCat}
                  onClick={() => {
                    if (open1) {
                      setOpen1(false);
                    }
                    setOpen(!open);
                  }}
                >
                  <h2 className={styles.title}>Task Categories</h2>
                  <div className={styles.logo}>
                    {open ? (
                      <LuMinus color="black" size={23} />
                    ) : (
                      <LuPlus color="black" size={23} />
                    )}
                  </div>
                </div>
                {open && (
                  <div className={styles.cat}>
                    {catName.map((item, index) => {
                      return (
                        <p
                          key={index}
                          className={`${styles.catName} ${
                            name === item.name && styles.active
                          }`}
                          onClick={() => setName(item.name)}
                        >
                          {item.name}
                        </p>
                      );
                    })}
                  </div>
                )}
              </div>
              <div className={styles.mainSec}>
                <div
                  className={styles.flexCat}
                  onClick={() => {
                    if (open) {
                      setOpen(false);
                    }
                    setOpen1(!open1);
                  }}
                >
                  <h2 className={styles.title}>PROJECT CATEGORIES</h2>
                  <div className={styles.logo}>
                    {open1 ? (
                      <LuMinus color="black" size={23} />
                    ) : (
                      <LuPlus color="black" size={23} />
                    )}
                  </div>
                </div>
                {open1 && (
                  <div className={styles.cat}>
                    {catName1.map((item, index) => {
                      return (
                        <p
                          key={index + 99}
                          className={`${styles.catName} ${
                            name === item.name && styles.active
                          }`}
                          onClick={() => setName(item.name)}
                        >
                          {item.name}
                        </p>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className={styles.scope_content}>
            <div className={styles.searchQ}>
              {/* <h3 className={styles.searchTitle}>Search our Services</h3> */}
              <div className={styles.input}>
                <img src={"/scope/search.png"} alt="10 turtle" />
                <input
                  type="text"
                  value={searchValue}
                  placeholder="Search our service"
                  onChange={(e) => {
                    setSearchValue(e.target.value);
                  }}
                />
              </div>
            </div>
            <UXDesign name={name} searchValue={searchValue} />
            {/* {selectedScope === "allscopes" && <Allscopes />} */}
            {/* {selectedScope === "uxdesign" && <UXDesign />}
            {selectedScope === "uidesign" && <UIDesign />}
            {selectedScope === "graphics" && <Graphics />}
            {selectedScope === "video" && <Motion />}
            {selectedScope === "development" && <Development />}
            {selectedScope === "maintenance" && <Maintenance />}
            {selectedScope === "seo" && <SEO />}
            {selectedScope === "hoisting" && <Hosting />}
            {selectedScope === "website" && <Websites />}
            {selectedScope === "funnels" && <Funnels />}
            {selectedScope === "marketplace" && <Marketplace />}
            {selectedScope === "portal" && <Portal />}
            {selectedScope === "directorysite" && <DirectorySite />} */}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Scope;
