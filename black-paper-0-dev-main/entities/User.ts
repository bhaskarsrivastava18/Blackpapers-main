import { Entity, PrimaryGeneratedColumn, Column } from "typeorm";

@Entity() // Marks this class as an entity that TypeORM will manage
export class User {
  @PrimaryGeneratedColumn()  // Marks the 'id' column as the primary key and auto-increment
  id!: number;  // Definite assignment assertion

  @Column()                 // 'name' column
  name!: string;  // Definite assignment assertion

  @Column({ unique: true }) // 'email' column, must be unique
  email!: string;  // Definite assignment assertion

  @Column()                 // 'password' column
  password!: string;

  @Column({ default: "BGC" }) // e.g., 'Super Admin', 'Admin', 'Sales Manager', 'BGC', 'Coordinator', 'Execution', 'Accounts', 'Client'
  role!: string;

  @Column({ default: "active" }) // 'active', 'inactive'
  status!: string;
}
