// export const api = {
//   async get<T>(path: string): Promise<T> {
//     const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}${path}`);
//     if (!res.ok) throw new Error(`Erro ao buscar ${path}`);
//     return res.json();
//   },

//   async post<T>(path: string, body: any): Promise<T> {
//     const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}${path}`, {
//       method: 'POST',
//       headers: { 'Content-Type': 'application/json' },
//       body: JSON.stringify(body),
//     });
//     if (!res.ok) throw new Error(await res.text());
//     return res.json();
//   },
// };
export const api = {
  get: async (url: string) => {
    const token = localStorage.getItem("token");
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}${url}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return res.json();
  },

  put: async (url: string) => {
    const token = localStorage.getItem("token");
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}${url}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    });
    return res.json();
  },
};