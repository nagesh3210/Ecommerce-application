import api from '@/lib/axios';

export const getProducts = async () => {
    const response = await api.get('/products');
    return response.data;
};

export const getProductById = async (id: number | string) => {
    const response = await api.get(`/products/${id}`);
    return response.data;
};
