import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { IGridEditEventArgs } from '@infragistics/igniteui-angular/grids/core';
import { IGX_GRID_DIRECTIVES } from '@infragistics/igniteui-angular/grids/grid';

@Component({
  selector: 'app-home',
  templateUrl: './home.html',
  styleUrl: './home.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [IGX_GRID_DIRECTIVES],
})
export class Home {
  protected readonly data = signal([
    { ID: 0, Active: true, Name: 'Name 0' },
    { ID: 1, Active: false, Name: 'Name 1' },
    { ID: 2, Active: false, Name: 'Name 2' },
    { ID: 3, Active: true, Name: 'Name 3' },
  ]);

  protected cellEditStart(event: IGridEditEventArgs) {
    // 行のキーが一致するデータを取り出す
    const rowData = this.data().find((r) => r.ID === event.rowKey);
    // Active 列の値が false の場合は、イベントをキャンセルする。
    if (rowData !== undefined && !rowData.Active) {
      event.cancel = true;
    }
  }
}
