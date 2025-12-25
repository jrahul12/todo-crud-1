import { Component, ElementRef, ViewChild } from '@angular/core';
import { ITodo } from '../models/todo';
import { todoData } from '../component/data';

@Component({
  selector: 'app-todo',
  templateUrl: './todo.component.html',
  styleUrls: ['./todo.component.scss']
})
export class TodoComponent {

  // todoArr: ITodo[] = todoData;

  // @ViewChild('todoItem') todoItem!: ElementRef<HTMLInputElement>;

  // onTodoAdd(): void {
  //   const value = this.todoItem.nativeElement.value.trim();
  //   if (!value) return;

  //   const todoObj: ITodo = {
  //     id: Date.now().toString(),
  //     todoItem: value
  //   };

  //   this.todoArr.push(todoObj);
  //   this.todoItem.nativeElement.value = '';
  // }

  // removeTodo(id: string): void {
  //   const index = this.todoArr.findIndex(t => t.id === id);
  //   if (index > -1) {
  //     this.todoArr.splice(index, 1);
  //   }
  // }

  // trackById(index: number, todo: ITodo): string {
  //   return todo.id;
  // }
}
