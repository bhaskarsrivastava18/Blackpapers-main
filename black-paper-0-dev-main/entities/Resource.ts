import { Entity, PrimaryGeneratedColumn, Column } from "typeorm";

@Entity()
export class Resource {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  name!: string;

  @Column()
  type!: string;

  @Column()
  size!: string;

  @Column()
  downloads!: string;

  @Column()
  category!: string;
}
