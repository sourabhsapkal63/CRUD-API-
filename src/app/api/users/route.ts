import { NextResponse } from 'next/server';
import { users, User } from './data';
import { ReadonlyRequestCookies } from 'next/dist/server/web/spec-extension/adapters/request-cookies';


//GET Use For READ Data
export async function GET() {
  return NextResponse.json(users);

}

//POST Use For CREATE Data
export async function POST(request: Request) {
  const body = await request.json();

  const newUser = {
    id: users.length + 1,
    name: body.name,
    email: body.email,  
  };
  users.push(newUser);

  return NextResponse.json(newUser, { status: 201 });
}


//PUT Use For UPDATE Data

export async function PUT(request: Request) {
  const body = await request.json();

  const user = users.find((u) => u.id === body.id);
  if (!user) {
    return NextResponse.json({ message: 'User not found' }, { status: 404 });
  }

  user.name = body.name || user.name;
  user.email = body.email || user.email;

  return NextResponse.json(user);
}


//DELETE Use For DELETE Data
export async function DELETE(request: Request) {
  const body = await request.json();

    const index = users.findIndex((u) => u.id === body.id);
    if (index === -1) {
      return NextResponse.json({ message: 'User not found' }, { status: 404 });
    }

    users.splice(index, 1);
    return NextResponse.json({ message: 'User deleted successfully' });
  }