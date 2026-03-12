class ProductService {

    getProductPrice(productId: number): number {

        console.log("ProductService: Getting product price...");

        if (productId === 100) {
            return 500;
        }

        return 0;
    }
}

class ProductController {

    private productService: ProductService;

    constructor() {
        this.productService = new ProductService();
    }

    getProduct(productId: number) {

        console.log("ProductController: Handling request...");

        const price = this.productService.getProductPrice(productId);

        console.log("Product price:", price);
    }
}

const controller = new ProductController();

controller.getProduct(100);