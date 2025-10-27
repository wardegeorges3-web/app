import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  imports: [CommonModule,FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  query = '';

  articles = [
    {title: 'Article 1',
      date: 'Oct 09, 2018',
      content: 'Content 1'
    },
    {title: 'Article 2',
      date: 'Oct 09, 2018',
      content: 'Content 2'
    },
    {title: 'Article 3',
      date: 'Oct 09, 2018',
      content: 'Content 3'
    },
    {title: 'Article 4',
      date: 'Oct 09, 2018',
      content: 'Content 4'
    }
  ];

  get filteredArticles(){
    if(!this.query.trim()) return this.articles

 const q = this.query.toLocaleLowerCase();
return this.articles.filter(article =>
  article.title.toLowerCase().includes(q) ||
  article.content.toLocaleLowerCase().includes(q)
);  }

highLight(text: string):string{
if(!this.query) return text;
const regex  = new RegExp(`${this.query}}`,'gi')
return text.replace(regex,'<mark>$1<mark')
}
}
