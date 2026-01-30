import axios from 'axios';

const veritasApi = axios.create({
  baseURL: 'http://192.168.1.9:8000', 
  headers: {
    'Content-Type': 'application/json',
  }
});

export default veritasApi;