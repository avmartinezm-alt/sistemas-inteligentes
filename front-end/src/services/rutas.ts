<<<<<<< HEAD
const API_URL = import.meta.env.VITE_API_URL;

export const obtenerRuta = async (origen: string, destino: string) => {
  const respuesta = await fetch(`${API_URL}/ruta`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      origen,
      destino,
    }),
  });

  if (!respuesta.ok) {
    throw new Error(`Error al obtener la ruta (${respuesta.status})`);
  }

  return await respuesta.json();
};

export const obtenerDistritoActual = async (lat: number, lon: number) => {
  const respuesta = await fetch(
    `${API_URL}/reversa?lat=${lat}&lon=${lon}`
  );

  if (!respuesta.ok) {
    throw new Error("No se pudo determinar tu distrito actual");
  }

  const datos = await respuesta.json();
  return datos.distrito as string;
};
=======
const API_KEY = "eyJvcmciOiI1YjNjZTM1OTc4NTExMTAwMDFjZjYyNDgiLCJpZCI6Ijc0OGIwNmJkZTc3NjQwMzc5MWNkZWI1YWY2NTY3YzIwIiwiaCI6Im11cm11cjY0In0=";

export const obtenerRuta = async(
    origen: [number, number],
    destino: [number, number]
    
) => {
    console.log("Origen:", origen);
    console.log("Destino:", destino);
    
    const respuesta = await fetch(
        "https://api.openrouteservice.org/v2/directions/cycling-regular/geojson",
        {
            method: "POST",
            headers: {
                Authorization: API_KEY,
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                coordinates: [
                    [origen[1], origen[0]],
                    [destino[1], destino[0]]
                ]
            })
        }
    );
    return await respuesta.json();
}
>>>>>>> a439af81744000bb97a695286e3577507f703dc4
