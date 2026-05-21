import { Entity, PrimaryGeneratedColumn, Column } from "typeorm";

@Entity()
export class Blog {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ unique: true })
  slug!: string;

  @Column()
  title!: string;

  @Column()
  excerpt!: string;

  @Column()
  category!: string;

  @Column()
  author!: string;

  @Column()
  date!: string;

  @Column()
  readTime!: string;

  @Column({ nullable: true })
  image!: string;

  @Column("text")
  content!: string;
}
