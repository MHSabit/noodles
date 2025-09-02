import { Entity, PrimaryGeneratedColumn, Column, Repository } from 'typeorm';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  // @Column({ unique: true })
  // username: string;

  @Column({ unique: true })
  email: string;

  @Column()
  password: string;

  @Column()
  userRole: string;
}

export type UserRepository = Repository<User>;