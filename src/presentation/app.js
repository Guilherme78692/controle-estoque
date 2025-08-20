import { InMemoryProductRepository } from "../persistence/InMemoryProductRepository.js";
import { ProductService } from "../business/ProductService.js";

const repository = new InMemoryProductRepository();
const service = new ProductService(repository);

try {
  console.log("=== Cadastro de produtos ===");
  service.createProduct("Teclado", 10, 150);
  service.createProduct("Mouse", 20, 80);

  console.log("\n=== Entrada de estoque ===");
  service.addStock("Teclado", 5);

  console.log("\n=== Saída de estoque ===");
  service.removeStock("Mouse", 2);

  console.log("\n=== Listagem de produtos ===");
  service.listProducts().forEach(p => {
    console.log(`${p.name} - Quantidade: ${p.quantity} - Preço: R$${p.price}`);
  });

  console.log("\n=== Tentando remover mais que o estoque ===");
  service.removeStock("Mouse", 100);
} catch (error) {
  console.error("Erro:", error.message);
}
