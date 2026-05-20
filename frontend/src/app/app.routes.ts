import { Routes } from '@angular/router';
import { Articles } from './articles/articles';
import { NewArticle } from './new-article/new-article';
import { EditArticle } from './edit-article/edit-article';

export const routes: Routes = [
    {
        path: '', component: Articles
    },
    {
        path: 'add', component: NewArticle
    },
    {
        path: 'edit/:articleId', component: EditArticle
    }
];
