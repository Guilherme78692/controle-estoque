import { Product } from "./product.js";

export class ProductService {
  constructor(repository) {
    this.repository = repository;
  }

  createProduct(name, quantity, price) {
    const existing = this.repository.findByName(name);
    if (existing) throw new Error("Produto já cadastrado.");
    const product = new Product(name, quantity, price);
    this.repository.save(product);
    return product;
  }

  addStock(name, amount) {
    const product = this.repository.findByName(name);
    if (!product) throw new Error("Produto não encontrado.");
    product.addStock(amount);
    return product;
  }

  removeStock(name, amount) {
    const product = this.repository.findByName(name);
    if (!product) throw new Error("Produto não encontrado.");
    product.removeStock(amount);
    return product;
  }

  listProducts() {
    return this.repository.findAll();
  }
}
