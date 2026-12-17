import { Component, OnInit } from '@angular/core';

import { IGridEditEventArgs } from 'igniteui-angular';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {
  title = 'kb3636-app1';

  public data: any[];
  public columns: any[];

  constructor(){}

  ngOnInit(): void {
    this.data = [
      { ID: 0, Active: true, Name: "Name 0" },
      { ID: 1, Active: false, Name: "Name 1" },
      { ID: 2, Active: false, Name: "Name 2" },
      { ID: 3, Active: true, Name: "Name 3" },
    ];
  }

  cellEditStart(event: IGridEditEventArgs){
    // 行IDが一致するデータを取り出す
    let rowData = this.data.find((r) => r.ID === event.rowID);
    // 見つかったら
    if(rowData !== undefined){
      // Active列の値がfalseの場合は、イベントをキャンセルする。
      if(!rowData.Active){
        event.cancel = true;
        return;
      }
    }
  }
}
