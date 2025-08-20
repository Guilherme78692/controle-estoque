import { ProductRepositoryInterface } from "../business/ProductRepositoryInterface.js";

export class InMemoryProductRepository extends ProductRepositoryInterface {
  constructor() {
    super();
    this.products = [];
  }

  save(product) {
    this.products.push(product);
  }

  findByName(name) {
    return this.products.find(p => p.name.toLowerCase() === name.toLowerCase());
  }

  findAll() {
    return [...this.products];
  }
}
