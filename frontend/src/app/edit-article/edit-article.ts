import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ArticleService } from '../services/article.service';

@Component({
  selector: 'app-edit-article',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './edit-article.html',
  styleUrl: './edit-article.scss',
})
export class EditArticle {

  articleId: any;
  article: any = {};

  constructor(private route: ActivatedRoute, private router: Router, private articleService: ArticleService) { }

  ngOnInit(): void {
    const routeParams = this.route.snapshot.paramMap;
    this.articleId = Number(routeParams.get('articleId'));
    console.log(this.articleId);
    this.articleService.find(this.articleId).subscribe((data: any)=>{
      this.article = data;
      console.log(this.article);

    });
  }
  update(){
    this.articleService.update(this.articleId, this.article).subscribe(()=>{
      this.router.navigateByUrl('/');
    })
  }

}
