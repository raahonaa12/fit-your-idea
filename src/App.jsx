import { useState, useEffect, useRef } from "react";

import "@fontsource/poppins";
import "@fontsource/montserrat";
import "@fontsource/oswald";
import "@fontsource/bebas-neue";
import "@fontsource/anton";
import "@fontsource/orbitron";
import "@fontsource/rajdhani";
import "@fontsource/teko";

import {
  Stage,
  Layer,
  Text,
  Image,
} from "react-konva";

export default function App() {
  const stageRef = useRef(null);

  const [text, setText] = useState(
    "Tu frase aquí"
  );

  const [shirtColor, setShirtColor] =
    useState("white");

  const [viewSide, setViewSide] =
    useState("front");

  const [size, setSize] = useState("M");

  const [fontFamily, setFontFamily] =
    useState("Poppins");

  const [textSize, setTextSize] =
    useState(28);

  const [textRotation, setTextRotation] =
    useState(0);

  const [uploadedImages, setUploadedImages] =
    useState([]);

  const [selectedImageId, setSelectedImageId] =
    useState(null);

  const [shirtImage, setShirtImage] =
    useState(null);

  const [textPos, setTextPos] = useState({
    x: 140,
    y: 370,
  });

  // CAMISETAS
  useEffect(() => {
    const img = new window.Image();

    const shirtMap = {
      front: {
        white: "/shirts/white.png",
        black: "/shirts/black.png",
        gray: "/shirts/gray.png",
        red: "/shirts/red.png",
        blue: "/shirts/blue.png",
        green: "/shirts/green.png",
        purple: "/shirts/purple.png",
        beige: "/shirts/beige.png",
      },

      back: {
        white: "/shirts/white-back.png",
        black: "/shirts/black-back.png",
        gray: "/shirts/gray-back.png",
        red: "/shirts/red-back.png",
        blue: "/shirts/blue-back.png",
        green: "/shirts/green-back.png",
        purple: "/shirts/purple-back.png",
        beige: "/shirts/beige-back.png",
      },
    };

    img.src =
      shirtMap[viewSide][shirtColor];

    img.onload = () => {
      setShirtImage(img);
    };
  }, [shirtColor, viewSide]);

  // SUBIR IMAGEN
  const handleImageUpload = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    const reader = new FileReader();

    reader.onload = () => {
      const img = new window.Image();

      img.src = reader.result;

      img.onload = () => {
        setUploadedImages((prev) => [
          ...prev,
          {
            id: Date.now(),
            image: img,
            x: 225,
            y: 250,
            size: 120,
            rotation: 0,
          },
        ]);
      };
    };

    reader.readAsDataURL(file);

    e.target.value = "";
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#dff5e1",
        fontFamily: "Arial",
        padding: "20px",
      }}
    >
      {/* LOGO */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          marginBottom: 25,
        }}
      >
        <img
          src="/logo.png"
          alt="logo"
          style={{
            width: 210,
          }}
        />
      </div>

      {/* CONTENEDOR PRINCIPAL */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "flex-start",
          gap: 20,
          flexWrap: "wrap",
          maxWidth: 1100,
          margin: "0 auto",
        }}
      >
        {/* PANEL */}
        <div
          style={{
            width: "100%",
            maxWidth: 260,
            background: "white",
            borderRadius: 25,
            padding: 22,
            boxShadow:
              "0 10px 25px rgba(0,0,0,0.08)",
          }}
        >
          <h2
            style={{
              fontSize: 24,
              marginBottom: 22,
              color: "#000",
              fontWeight: "900",
            }}
          >
            Personaliza
          </h2>

          {/* COLORES */}
          <div>
            <p
              style={{
                fontWeight: "900",
                marginBottom: 12,
                fontSize: 14,
                color: "#000",
              }}
            >
              Color camiseta
            </p>

            <div
              style={{
                display: "grid",
                gridTemplateColumns:
                  "repeat(4,1fr)",
                gap: 10,
              }}
            >
              {[
                {
                  name: "white",
                  color: "white",
                },
                {
                  name: "black",
                  color: "black",
                },
                {
                  name: "gray",
                  color: "#6b7280",
                },
                {
                  name: "red",
                  color: "#dc2626",
                },
                {
                  name: "blue",
                  color: "#2563eb",
                },
                {
                  name: "green",
                  color: "#16a34a",
                },
                {
                  name: "purple",
                  color: "#9333ea",
                },
                {
                  name: "beige",
                  color: "#d6c3a5",
                },
              ].map((item) => (
                <button
                  key={item.name}
                  onClick={() =>
                    setShirtColor(item.name)
                  }
                  style={{
                    width: 38,
                    height: 38,
                    borderRadius: "50%",
                    border:
                      shirtColor === item.name
                        ? "3px solid black"
                        : "2px solid #ccc",
                    background: item.color,
                    cursor: "pointer",
                  }}
                />
              ))}
            </div>
          </div>

          {/* FRONT BACK */}
          <div style={{ marginTop: 25 }}>
            <p
              style={{
                fontWeight: "900",
                marginBottom: 10,
                fontSize: 14,
                color: "#000",
              }}
            >
              Vista
            </p>

            <div
              style={{
                display: "flex",
                gap: 8,
              }}
            >
              <button
                onClick={() =>
                  setViewSide("front")
                }
                style={{
                  flex: 1,
                  padding: 10,
                  borderRadius: 10,
                  border:
                    viewSide === "front"
                      ? "2px solid black"
                      : "1px solid #ccc",
                  background:
                    viewSide === "front"
                      ? "black"
                      : "white",
                  color:
                    viewSide === "front"
                      ? "white"
                      : "black",
                  cursor: "pointer",
                  fontWeight: "bold",
                  fontSize: 12,
                }}
              >
                FRONT
              </button>

              <button
                onClick={() =>
                  setViewSide("back")
                }
                style={{
                  flex: 1,
                  padding: 10,
                  borderRadius: 10,
                  border:
                    viewSide === "back"
                      ? "2px solid black"
                      : "1px solid #ccc",
                  background:
                    viewSide === "back"
                      ? "black"
                      : "white",
                  color:
                    viewSide === "back"
                      ? "white"
                      : "black",
                  cursor: "pointer",
                  fontWeight: "bold",
                  fontSize: 12,
                }}
              >
                BACK
              </button>
            </div>
          </div>

          {/* TALLAS */}
          <div style={{ marginTop: 25 }}>
            <p
              style={{
                fontWeight: "900",
                marginBottom: 10,
                fontSize: 14,
                color: "#000",
              }}
            >
              Talla
            </p>

            <div
              style={{
                display: "flex",
                gap: 6,
                flexWrap: "wrap",
              }}
            >
              {[
                "XS",
                "S",
                "M",
                "L",
                "XL",
              ].map((item) => (
                <button
                  key={item}
                  onClick={() => setSize(item)}
                  style={{
                    padding: "8px 12px",
                    borderRadius: 10,
                    border:
                      size === item
                        ? "2px solid black"
                        : "1px solid #ccc",
                    background:
                      size === item
                        ? "black"
                        : "white",
                    color:
                      size === item
                        ? "white"
                        : "black",
                    cursor: "pointer",
                    fontWeight: "bold",
                    fontSize: 12,
                  }}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          {/* SUBIR */}
          <div style={{ marginTop: 25 }}>
            <p
              style={{
                fontWeight: "900",
                fontSize: 14,
                color: "#000",
              }}
            >
              Subir imagen
            </p>

            <input
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              style={{
                marginTop: 10,
                fontSize: 12,
              }}
            />
          </div>

          {/* ELIMINAR */}
          {uploadedImages.length > 0 && (
            <button
              onClick={() => {
                setUploadedImages([]);
                setSelectedImageId(null);
              }}
              style={{
                marginTop: 18,
                width: "100%",
                padding: 10,
                borderRadius: 10,
                border: "none",
                background: "#dc2626",
                color: "white",
                fontWeight: "bold",
                cursor: "pointer",
                fontSize: 12,
              }}
            >
              Eliminar imágenes
            </button>
          )}

          {/* TAMAÑO TEXTO */}
          <div style={{ marginTop: 22 }}>
            <p
              style={{
                fontWeight: "900",
                marginBottom: 10,
                fontSize: 14,
                color: "#000",
              }}
            >
              Tamaño texto
            </p>

            <input
              type="range"
              min="16"
              max="80"
              value={textSize}
              onChange={(e) =>
                setTextSize(
                  Number(e.target.value)
                )
              }
              style={{
                width: "100%",
              }}
            />
          </div>

          {/* ROTACION TEXTO */}
          <div style={{ marginTop: 22 }}>
            <p
              style={{
                fontWeight: "900",
                marginBottom: 10,
                fontSize: 14,
                color: "#000",
              }}
            >
              Rotación texto
            </p>

            <input
              type="range"
              min="-180"
              max="180"
              value={textRotation}
              onChange={(e) =>
                setTextRotation(
                  Number(e.target.value)
                )
              }
              style={{
                width: "100%",
              }}
            />
          </div>

          {/* ROTACION IMAGEN */}
          {selectedImageId && (
            <div style={{ marginTop: 22 }}>
              <p
                style={{
                  fontWeight: "900",
                  marginBottom: 10,
                  fontSize: 14,
                  color: "#000",
                }}
              >
                Rotación imagen
              </p>

              <input
                type="range"
                min="-180"
                max="180"
                value={
                  uploadedImages.find(
                    (img) =>
                      img.id ===
                      selectedImageId
                  )?.rotation || 0
                }
                onChange={(e) => {
                  const rotation =
                    Number(
                      e.target.value
                    );

                  setUploadedImages(
                    (prev) =>
                      prev.map((img) =>
                        img.id ===
                        selectedImageId
                          ? {
                              ...img,
                              rotation,
                            }
                          : img
                      )
                  );
                }}
                style={{
                  width: "100%",
                }}
              />
            </div>
          )}

          {/* TIPOGRAFIA */}
          <div style={{ marginTop: 22 }}>
            <p
              style={{
                fontWeight: "900",
                marginBottom: 10,
                fontSize: 14,
                color: "#000",
              }}
            >
              Tipografía
            </p>

            <select
              value={fontFamily}
              onChange={(e) =>
                setFontFamily(e.target.value)
              }
              style={{
                width: "100%",
                padding: 10,
                borderRadius: 10,
                border: "1px solid #ccc",
                fontSize: 13,
              }}
            >
              <option value="Poppins">
                Poppins
              </option>
              <option value="Montserrat">
                Montserrat
              </option>
              <option value="Oswald">
                Oswald
              </option>
              <option value="Bebas Neue">
                Bebas Neue
              </option>
              <option value="Anton">
                Anton
              </option>
              <option value="Orbitron">
                Orbitron
              </option>
              <option value="Rajdhani">
                Rajdhani
              </option>
              <option value="Teko">
                Teko
              </option>
            </select>
          </div>

          {/* TEXTO */}
          <div style={{ marginTop: 22 }}>
            <p
              style={{
                fontWeight: "900",
                fontSize: 14,
                color: "#000",
              }}
            >
              Texto
            </p>

            <input
              value={text}
              onChange={(e) =>
                setText(e.target.value)
              }
              placeholder="Tu frase aquí"
              style={{
                width: "100%",
                marginTop: 10,
                padding: 10,
                borderRadius: 10,
                border: "1px solid #ccc",
                fontSize: 13,
              }}
            />
          </div>
        </div>

        {/* PREVIEW */}
        <div
          style={{
            width: "100%",
            maxWidth: 470,
            height: 620,
            marginTop: 25,
            background: "white",
            borderRadius: 30,
            boxShadow:
              "0 10px 25px rgba(0,0,0,0.08)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            position: "relative",
          }}
        >
          {/* DESCARGAR */}
          <button
            onClick={() => {
              const uri =
                stageRef.current.toDataURL();

              const link =
                document.createElement("a");

              link.download =
                "fit-your-idea-design.png";

              link.href = uri;

              link.click();
            }}
            style={{
              position: "absolute",
              bottom: 16,
              right: 16,
              zIndex: 10,
              padding: "10px 14px",
              borderRadius: 10,
              border: "none",
              background: "black",
              color: "white",
              fontWeight: "bold",
              cursor: "pointer",
              fontSize: 12,
            }}
          >
            Descargar diseño
          </button>

          {/* GUARDAR */}
          <button
            onClick={() => {
              const designData = {
                text,
                shirtColor,
                size,
                viewSide,
                fontFamily,
                textSize,
                textRotation,
                textPos,
              };

              localStorage.setItem(
                "fityouridea-design",
                JSON.stringify(designData)
              );

              alert("Diseño guardado 🔥");
            }}
            style={{
              position: "absolute",
              bottom: 16,
              left: 16,
              zIndex: 10,
              padding: "10px 14px",
              borderRadius: 10,
              border: "none",
              background: "#16a34a",
              color: "white",
              fontWeight: "bold",
              cursor: "pointer",
              fontSize: 12,
            }}
          >
            Guardar diseño
          </button>

          <Stage
            width={450}
            height={560}
            ref={stageRef}
          >
            <Layer>
              {/* CAMISETA */}
              {shirtImage && (
                <Image
                  image={shirtImage}
                  x={65}
                  y={45}
                  width={320}
                  height={450}
                />
              )}

              {/* IMAGENES */}
              {uploadedImages.map((item) => (
                <Image
                  key={item.id}
                  image={item.image}
                  x={item.x}
                  y={item.y}
                  width={item.size}
                  height={item.size}
                  rotation={item.rotation}
                  offsetX={item.size / 2}
                  offsetY={item.size / 2}
                  draggable
                  onClick={() =>
                    setSelectedImageId(
                      item.id
                    )
                  }
                  onDragEnd={(e) => {
                    setUploadedImages(
                      (prev) =>
                        prev.map((img) =>
                          img.id === item.id
                            ? {
                                ...img,
                                x: e.target.x(),
                                y: e.target.y(),
                              }
                            : img
                        )
                    );
                  }}
                />
              ))}

              {/* TEXTO */}
              <Text
                text={text}
                x={textPos.x}
                y={textPos.y}
                width={200}
                rotation={textRotation}
                draggable
                onDragEnd={(e) => {
                  setTextPos({
                    x: e.target.x(),
                    y: e.target.y(),
                  });
                }}
                align="center"
                fontSize={textSize}
                fontFamily={fontFamily}
                fontStyle="bold"
                fill={
                  shirtColor === "black"
                    ? "white"
                    : "black"
                }
              />
            </Layer>
          </Stage>
        </div>
      </div>
    </div>
  );
}