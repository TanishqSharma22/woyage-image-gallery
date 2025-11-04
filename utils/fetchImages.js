import axios from 'axios';

export async function fetchImages() {
  const res = await axios.get('https://picsum.photos/v2/list?page=1&limit=30');
  return res.data;
}
