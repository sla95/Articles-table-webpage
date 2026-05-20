import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ArticleService } from '../services/article.service';

@Component({
  selector: 'app-articles',
  standalone: true,              
  imports: [CommonModule, RouterLink],
  templateUrl: './articles.html',
  styleUrls: ['./articles.scss'] 
})
export class Articles implements OnInit {

  articles: any[] = [];

  constructor(private articleService: ArticleService) {}

  ngOnInit(): void {
    this.showArticles();
  }

  showArticles(){
    this.articleService.listArticles().subscribe((article: any) => {
      console.log('FULL RESPONSE:', article);

      this.articles = article;
    });
  }

  deleteArticle(id: any){
    this.articleService.deleteArticle(id).subscribe(() => {
      this.showArticles();
    });
  }

}
