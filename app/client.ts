export type Person = { name: string; role: string };
export type Slot = {
  id: string;
  title: string;
  start: number;
  teacher: string;
  cost: number;
  paid: number;
  taken: number;
  mine: number;
};
export async function api(action: string, params: object = {}) {
  const response = await fetch("/api", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ action, ...params }),
  });
  const data = await response.json();
  if (!response.ok) throw Error(data.error);
  return data;
}
