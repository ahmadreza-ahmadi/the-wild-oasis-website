import { notFound } from 'next/navigation';
import supabase from '../_lib/supabase';
import { Tables } from '../_types/database';

export async function getCabinService(id: Tables<'cabins'>['id']) {
  const { data, error } = await supabase
    .from('cabins')
    .select('*')
    .eq('id', id)
    .single();

  if (error) {
    console.error(error);
    notFound();
  }

  return data;
}

export const getCabinsService = async function (options?: {
  filter?: Record<string, unknown>;
}) {
  let query = supabase
    .from('cabins')
    .select('id, name, maxCapacity, regularPrice, discount, imageUrl')
    .order('name');

  if (options?.filter?.capacity) {
    const { capacity } = options.filter;
    if (capacity === 'small') query = query.lte('maxCapacity', 3);
    else if (capacity === 'medium')
      query = query.gte('maxCapacity', 4).lte('maxCapacity', 7);
    else if (capacity === 'large') query = query.gte('maxCapacity', 8);
  }

  const { error, data } = await query;

  if (error) {
    console.error(error);
    throw new Error('Cabins could not be loaded');
  }

  return data;
};
