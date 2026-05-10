export type Screen = 'home' | 'discover' | 'profile' | 'messages' | 'detail' | 'form' | 'login';

export interface Pet {
  id: string;
  name: string;
  species: 'dog' | 'cat';
  breed: string;
  age: string;
  gender: 'male' | 'female';
  distance: string;
  location: string;
  image: string;
  tags: string[];
  description: string;
  status: 'available' | 'pending' | 'adopted';
  created_at: string;
}

export interface Notification {
  id: string;
  user_id: string;
  title: string;
  content: string;
  type: 'application' | 'match' | 'system' | 'tips';
  is_read: boolean;
  pet_id?: string;
  created_at: string;
}

export interface Application {
  id: string;
  user_id: string;
  pet_id: string;
  applicant_name: string;
  phone: string;
  address: string;
  housing_type?: string;
  reason?: string;
  status: 'pending' | 'reviewing' | 'approved' | 'rejected';
  created_at: string;
  pets?: Pet;
}
