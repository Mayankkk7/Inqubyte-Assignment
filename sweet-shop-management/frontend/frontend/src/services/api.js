const API = "http://localhost:5000/api";

export const fetchSweets = async () => {
  const token = localStorage.getItem("token");

  const res = await fetch(`${API}/sweets`, {
    headers: {
      Authorization: `Bearer ${token}`
    }
  });

  return res.json();
};

export const addSweet = async (sweet) => {
  const token = localStorage.getItem("token");

  const res = await fetch(`${API}/sweets`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify(sweet)
  });

  return res.json();
};
