import {
  Col,
  Empty,
  Flex,
  Listy,
  ListyProps,
  Pagination,
  PaginationProps,
  Row,
  Spin
} from 'antd'
import { Key } from 'react'
type ListProps = {
  span?: number
  layout?: 'vertical' | 'horizontal'
  loading: boolean
  paginationProps: PaginationProps
} & ListyProps<any, Key>
const List: React.FC<ListProps> = ({
  span = 12,
  rowKey = 'id',
  items = [],
  itemRender,
  layout = 'vertical',
  loading,
  paginationProps,
  ...restProps
}: ListProps) => {
  return (
    <Spin spinning={loading}>
      {items.length > 0 ? (
        <Flex vertical justify='space-between' gap={20}>
          {layout === 'vertical' ? (
            <Listy
              {...restProps}
              items={items}
              rowKey={rowKey}
              itemRender={itemRender}
            />
          ) : (
            <Row {...restProps} gutter={20}>
              {items.map((item: any, index: number) => (
                <Col
                  span={span}
                  key={
                    typeof rowKey === 'function'
                      ? rowKey(item, index)
                      : item[rowKey]
                  }
                >
                  {itemRender(item, index)}
                </Col>
              ))}
            </Row>
          )}
          <Pagination {...paginationProps} />
        </Flex>
      ) : (
        <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} />
      )}
    </Spin>
  )
}

export default List
