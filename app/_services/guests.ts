import supabase from '../_lib/supabase';
import { Tables, TablesInsert, TablesUpdate } from '../_types/database';

export async function getGuestService(email: Tables<'guests'>['email']) {
  const { data } = await supabase
    .from('guests')
    .select('*')
    .eq('email', email)
    .single();

  return data;
}

export async function createGuestService(newGuest: TablesInsert<'guests'>) {
  const { data, error } = await supabase.from('guests').insert([newGuest]);

  if (error) {
    console.error(error);
    throw new Error('Guest could not be created');
  }

  return data;
}

export async function updateGuestService(
  id: Tables<'guests'>['id'],
  updatedFields: TablesUpdate<'guests'>
) {
  const { data, error } = await supabase
    .from('guests')
    .update(updatedFields)
    .eq('id', id)
    .select()
    .single();

  if (error) {
    console.error(error);
    throw new Error('Guest could not be updated');
  }

  return data;
}
