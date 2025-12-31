import { createClient } from '@supabase/supabase-js';;
import 'dotenv/config.js';

const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY
);

export default supabase

// | SQL       | Supabase |
// | --------- | -------- |
// | `=`       | `eq()`   |
// | `!=`      | `neq()`  |
// | `>`       | `gt()`   |
// | `<`       | `lt()`   |
// | `IN`      | `in()`   |
// | `LIKE`    | `like()` |
// | `IS NULL` | `is()`   |

// UPDATE
// await supabase
//   .from('users')
//   .update({ age: 31 })
//   .eq('email', 'aviel@mail.com')
// UPSERT
// await supabase
//   .from('users')
//   .upsert({
//     email: 'a@mail.com',
//     name: 'A'
//   })


// DELETE
// await supabase
//   .from('users')
//   .delete()
//   .eq('id', 'xxx')

// SELECT
// const { data, error } = await supabase
//   .from('users')
//   .select('*')
//   .eq('username', 'aviel')
//   .eq('password', '1234')

// INSERT
// await supabase
//   .from('users')
//   .insert({ username: 'aviel', password: '1234', created_at: new Date().toISOString() })
//   .select()
//   .eq('username', 'aviel')
//   .eq('password', '1234')

// .order('created_at', { ascending: false })
// .range(20, 29)
// .limit(10)
// .single()
// .select('*', { count: 'exact' })



