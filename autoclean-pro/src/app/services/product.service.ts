import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Product } from '../models/product.model';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private productsSubject: BehaviorSubject<Product[]>;
  public products: Observable<Product[]>;

  constructor() {
    const storedProducts = localStorage.getItem('products');
    const initialProducts = storedProducts ? JSON.parse(storedProducts) : this.getDefaultProducts();
    this.productsSubject = new BehaviorSubject<Product[]>(initialProducts);
    this.products = this.productsSubject.asObservable();
    
    if (!storedProducts) {
      this.saveProducts(initialProducts);
    }
  }

  private getDefaultProducts(): Product[] {
    return [
      {
        id: '1',
        name: 'Cera Premium Carnaúba',
        description: 'Cera de carnaúba premium para proteção e brilho intenso. Fórmula exclusiva com proteção UV.',
        price: 89.90,
        image: 'https://images.unsplash.com/photo-1519864600265-abb23847ef2c?w=500', // nova imagem de cera carnaúba
        category: 'acabamento',
        inStock: true,
        createdAt: new Date()
      },
      {
        id: '2',
        name: 'Shampoo Automotivo pH Neutro',
        description: 'Shampoo concentrado com pH neutro, remove sujeira sem agredir a pintura.',
        price: 45.90,
        image: 'https://images.unsplash.com/photo-1563720360172-67b8f3dce741?w=500',
        category: 'lavagem',
        inStock: true,
        createdAt: new Date()
      },
      {
        id: '3',
        name: 'Kit Panos de Microfibra Premium',
        description: 'Kit com 5 panos de microfibra de alta qualidade. Perfeito para polimento e secagem.',
        price: 79.90,
        image: 'https://images.unsplash.com/photo-1585829365295-ab7cd400c167?w=500',
        category: 'acessorios',
        inStock: true,
        createdAt: new Date()
      },
      {
        id: '4',
        name: 'Detalhador Spray Quick Detailer',
        description: 'Spray detalhador para remoção rápida de marcas e realce do brilho entre lavagens.',
        price: 54.90,
        image: 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=500',
        category: 'acabamento',
        inStock: true,
        createdAt: new Date()
      },
      {
        id: '5',
        name: 'Limpador de Interior Multiuso',
        description: 'Limpador profissional para painel, couro e plásticos internos.',
        price: 39.90,
        image: 'https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?w=500',
        category: 'interior',
        inStock: true,
        createdAt: new Date()
      },
      {
        id: '6',
        name: 'Pretinho para Pneus Ultra Brilho',
        description: 'Renovador de pneus com efeito molhado duradouro e proteção UV.',
        price: 34.90,
        image: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=500',
        category: 'acabamento',
        inStock: true,
        createdAt: new Date()
      }
    ];
  }

  getProducts(): Product[] {
    return this.productsSubject.value;
  }

  getProductById(id: string): Product | undefined {
    return this.productsSubject.value.find(p => p.id === id);
  }

  addProduct(product: Product): void {
    const products = [...this.productsSubject.value, product];
    this.saveProducts(products);
    this.productsSubject.next(products);
  }

  updateProduct(product: Product): void {
    const products = this.productsSubject.value.map(p => 
      p.id === product.id ? product : p
    );
    this.saveProducts(products);
    this.productsSubject.next(products);
  }

  deleteProduct(id: string): void {
    const products = this.productsSubject.value.filter(p => p.id !== id);
    this.saveProducts(products);
    this.productsSubject.next(products);
  }

  private saveProducts(products: Product[]): void {
    localStorage.setItem('products', JSON.stringify(products));
  }
}
