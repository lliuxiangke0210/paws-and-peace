import dotenv from 'dotenv';
import { createClient } from '@supabase/supabase-js';

dotenv.config({ path: '../.env' });

const supabase = createClient(
  process.env.SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

async function seed() {
  console.log('Seeding pets...');
  const pets = [
    { name: '花生', species: 'dog', breed: '比格犬 (Beagle)', age: '2岁', gender: 'male', distance: '2.5km', location: '北京市朝阳区', image: 'https://images.unsplash.com/photo-1537151608828-ea2b11777ee8?auto=format&fit=crop&q=80&w=800', tags: ['新到', '已接种'], description: '花生是一个非常精力充沛的小家伙。他喜欢在公园里探索每一个角落。', status: 'available' },
    { name: '桔子', species: 'cat', breed: '橘猫', age: '8个月', gender: 'female', distance: '1.2km', location: '北京市海淀区', image: 'https://images.unsplash.com/photo-1543852786-1cf6624b9987?auto=format&fit=crop&q=80&w=800', tags: ['已接种', '性格温顺'], description: '桔子很文静，喜欢安静地呆在窗台晒太阳。', status: 'available' },
    { name: '阳光', species: 'dog', breed: '金毛寻回犬', age: '3个月', gender: 'female', distance: '5.0km', location: '北京市朝阳区', image: 'https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&q=80&w=800', tags: ['金毛混合', '非常活泼'], description: '阳光正如她的名字，是每个人的开心果。', status: 'available' },
    { name: '公爵', species: 'cat', breed: '缅因猫', age: '4岁', gender: 'male', distance: '0.8km', location: '北京市东城区', image: 'https://images.unsplash.com/photo-1533738363-b7f9aef128ce?auto=format&fit=crop&q=80&w=800', tags: ['颜值担当', '成熟稳重'], description: '公爵是一只非常有气质的猫。', status: 'available' },
    { name: '柯比', species: 'dog', breed: '柯基', age: '1.5岁', gender: 'male', distance: '3.2km', location: '北京市朝阳区', image: 'https://images.unsplash.com/photo-1513245530247-9b50b55500d4?auto=format&fit=crop&q=80&w=800', tags: ['温顺', '已绝育'], description: '柯比喜欢户外运动，对人非常友好。', status: 'available' },
    { name: '巴纳比', species: 'dog', breed: '金毛混血', age: '2岁', gender: 'male', distance: '3.2km', location: '北京市朝阳区', image: 'https://images.unsplash.com/photo-1518717758536-85ae29035b6d?auto=format&fit=crop&q=80&w=800', tags: ['已接种', '健康', '受过训练', '对儿童友好'], description: '巴纳比是一个温柔、深情的大男孩。', status: 'available' },
  ];

  for (const pet of pets) {
    const { error } = await supabase.from('pets').insert(pet);
    if (error) console.error(`Failed to insert ${pet.name}:`, error.message);
    else console.log(`Inserted: ${pet.name}`);
  }
  console.log('Seed complete!');
}

seed().catch(console.error);
