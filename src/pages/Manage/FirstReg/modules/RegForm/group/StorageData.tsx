import {
  ProForm,
  ProFormDependency,
  ProFormRadio,
  ProFormSelect,
  ProFormText,
  ProFormTextArea,
  ProFormUploadButton
} from '@ant-design/pro-components'
import { Button, Checkbox, Col, Row } from 'antd'
import { rules, tooltips } from '../config'
import {
  productionMethodEnum,
  depositMethodEnum,
  dataStorageUnitEnum,
  whetherEnum,
  desensitizationMethodEnum,
  storageMethodEnum,
  dataProvisionFormatEnum,
  dataStructureEnum,
  updateFrequencyEnum,
  sensitiveInvolvingSubjectEnum,
  updateMethodEnum
} from '@/pages/Manage/Enum'
import useCustomUpload, { getFileName } from '@/hooks/useCustomUpload'
import styles from '../index.module.scss'
import { normalizeText } from '@/utils/common'
import { downloadFile } from '@/utils/files'
import { memo } from 'react'

interface StorageDataProps {
  uploadOnlyId?: string
  setUploadCount?: any
  templateFiles?: Record<string, string> | null
}
const StorageData: React.FC<StorageDataProps> = ({
  uploadOnlyId,
  setUploadCount,
  templateFiles = null
}) => {
  return (
    <>
      <ProForm.Item
        name='productionMethod'
        label='数据产生方式'
        tooltip={tooltips.productionMethod}
        rules={rules.storageData.productionMethod}
      >
        <Checkbox.Group
          style={{ width: '680px' }}
          className={styles.productionMethodCheckboxGroup}
        >
          <Row gutter={[16, 16]}>
            {productionMethodEnum.map((item) => (
              <Col key={item.value} xs={24} md={12}>
                <Checkbox
                  value={item.value}
                  className={styles.productionMethodCheckbox}
                >
                  <div style={{ fontWeight: 600 }}>{item.label}</div>
                  <div style={{ marginTop: 8, color: 'rgba(0,0,0,0.45)' }}>
                    {item.desc}
                  </div>
                </Checkbox>
              </Col>
            ))}
          </Row>
        </Checkbox.Group>
      </ProForm.Item>
      <ProFormDependency name={['productionMethod']}>
        {({ productionMethod }) =>
          productionMethod?.includes('6') ? (
            <ProFormText
              name='productionOtherMethod'
              label='其他数据产生方式说明'
              normalize={normalizeText}
              tooltip={tooltips.productionOtherMethod}
              rules={rules.storageData.productionOtherMethod}
              fieldProps={{
                maxLength: 100,
                showCount: true
              }}
            />
          ) : null
        }
      </ProFormDependency>
      <ProFormRadio.Group
        tooltip={tooltips.dataStructure}
        name='dataStructure'
        label='数据结构'
        rules={rules.storageData.dataStructure}
        options={dataStructureEnum}
      />
      <ProFormDependency name={['dataStructure']}>
        {({ dataStructure }) =>
          dataStructure === '4' ? (
            <ProFormText
              name='dataOtherStructure'
              label='其他数据结构'
              normalize={normalizeText}
              tooltip={tooltips.dataOtherStructure}
              rules={rules.storageData.dataOtherStructure}
              fieldProps={{
                maxLength: 100,
                showCount: true
              }}
            />
          ) : null
        }
      </ProFormDependency>
      <ProFormSelect
        name='dataProvisionFormat'
        label='数据提供格式'
        tooltip={tooltips.dataProvisionFormat}
        rules={rules.storageData.dataProvisionFormat}
        options={dataProvisionFormatEnum}
        placeholder='请选择数据提供格式'
      />
      <ProFormDependency name={['dataProvisionFormat']}>
        {({ dataProvisionFormat }) =>
          dataProvisionFormat === '5' ? (
            <ProFormText
              name='dataProvisionOtherFormat'
              label='其他数据提供格式'
              normalize={normalizeText}
              tooltip={tooltips.dataProvisionOtherFormat}
              rules={rules.storageData.dataProvisionOtherFormat}
              fieldProps={{
                maxLength: 100,
                showCount: true
              }}
            />
          ) : null
        }
      </ProFormDependency>
      <ProFormSelect
        name='storageMethod'
        label='数据存储方式'
        tooltip={tooltips.storageMethod}
        rules={rules.storageData.storageMethod}
        options={storageMethodEnum}
        placeholder='请选择数据存储方式'
      />
      <ProFormDependency name={['storageMethod']}>
        {({ storageMethod }) =>
          storageMethod === '7' ? (
            <ProFormText
              name='storageOtherMethod'
              label='其他数据存储方式'
              normalize={normalizeText}
              tooltip={tooltips.storageOtherMethod}
              rules={rules.storageData.storageOtherMethod}
              fieldProps={{
                maxLength: 100,
                showCount: true
              }}
            />
          ) : null
        }
      </ProFormDependency>
      <ProFormText
        label='数据存储量(初始)'
        name='dataStorage'
        rules={rules.storageData.dataStorage}
        normalize={normalizeText}
        fieldProps={{
          maxLength: 10,
          showCount: true,
          placeholder: '请输入数据存储量(初始)',
          addonAfter: (
            <ProFormSelect
              name='dataStorageUnit'
              options={dataStorageUnitEnum}
              placeholder='请选择单位'
            />
          )
        }}
      />
      <ProFormSelect
        name='updateFrequency'
        label='更新频率'
        rules={rules.storageData.updateFrequency}
        options={updateFrequencyEnum}
        placeholder='请选择更新频率'
      />
      <ProFormDependency name={['updateFrequency']}>
        {({ updateFrequency }) =>
          updateFrequency === '11' ? (
            <ProFormText
              name='updateOtherFrequency'
              label='其他更新频率'
              normalize={normalizeText}
              tooltip={tooltips.updateOtherFrequency}
              rules={rules.storageData.updateOtherFrequency}
              fieldProps={{
                maxLength: 100,
                showCount: true
              }}
            />
          ) : null
        }
      </ProFormDependency>
      <ProFormSelect
        name='updateMethod'
        label='更新方式'
        tooltip={tooltips.updateMethod}
        rules={rules.storageData.updateMethod}
        options={updateMethodEnum}
        placeholder='请选择更新方式'
      />
      <ProFormText
        label='数据存储量(增长)'
        name='dataStorageIncrease'
        normalize={normalizeText}
        tooltip={tooltips.dataStorageIncrease}
        rules={rules.storageData.dataStorageIncrease}
        fieldProps={{
          maxLength: 10,
          showCount: true,
          addonAfter: (
            <ProFormSelect
              name='dataStorageIncreaseUnit'
              options={dataStorageUnitEnum}
              placeholder='请选择单位'
            />
          )
        }}
      />
      <ProFormRadio.Group
        name='sensitiveInformation'
        label='是否包含敏感信息'
        tooltip={tooltips.sensitiveInformation}
        rules={rules.storageData.sensitiveInformation}
        options={whetherEnum}
      />
      <ProFormDependency name={['sensitiveInformation']}>
        {({ sensitiveInformation }) =>
          sensitiveInformation === '1' ? (
            <>
              <ProFormSelect
                name='sensitiveInvolvingSubject'
                label='涉及主体'
                tooltip={tooltips.sensitiveInvolvingSubject}
                rules={rules.storageData.sensitiveInvolvingSubject}
                options={sensitiveInvolvingSubjectEnum}
              />
              <ProFormText
                name='sensitiveDataCoverageNumber'
                label='数据覆盖数量'
                normalize={normalizeText}
                tooltip={tooltips.sensitiveDataCoverageNumber}
                rules={rules.storageData.sensitiveDataCoverageNumber}
                fieldProps={{
                  maxLength: 100,
                  showCount: true
                }}
              />
              <ProFormRadio.Group
                name='desensitizationSituation'
                label='是否脱敏'
                tooltip={tooltips.desensitizationSituation}
                rules={rules.storageData.desensitizationSituation}
                options={whetherEnum}
              />
              <ProFormDependency name={['desensitizationSituation']}>
                {({ desensitizationSituation }) =>
                  desensitizationSituation === '1' ? (
                    <ProFormSelect
                      name='desensitizationMethod'
                      label='脱敏方式'
                      tooltip={tooltips.desensitizationMethod}
                      rules={rules.storageData.desensitizationMethod}
                      options={desensitizationMethodEnum}
                      placeholder='请选择脱敏方式'
                    />
                  ) : null
                }
              </ProFormDependency>
              <ProFormDependency name={['desensitizationMethod']}>
                {({ desensitizationMethod }) =>
                  desensitizationMethod === '7' ? (
                    <ProFormText
                      name='desensitizationOtherMethod'
                      label='其他脱敏方式'
                      normalize={normalizeText}
                      tooltip={tooltips.desensitizationOtherMethod}
                      rules={rules.storageData.desensitizationOtherMethod}
                      fieldProps={{
                        maxLength: 100,
                        showCount: true
                      }}
                    />
                  ) : null
                }
              </ProFormDependency>
            </>
          ) : null
        }
      </ProFormDependency>
      <ProFormRadio.Group
        name='depositMethod'
        label='存证方式'
        tooltip={tooltips.depositMethod}
        rules={rules.storageData.depositMethod}
        options={depositMethodEnum}
      />
      <ProFormTextArea
        name='depositDescription'
        label='存证方式说明'
        normalize={normalizeText}
        tooltip={tooltips.depositDescription}
        rules={rules.storageData.depositDescription}
        fieldProps={{
          maxLength: 200,
          showCount: true,
          placeholder: '请输入存证方式说明'
        }}
      />
      <ProFormUploadButton
        title='上传'
        label='存证证明文件'
        name='depositProofDocument'
        max={5}
        tooltip={tooltips.depositProofDocument}
        rules={rules.storageData.depositProofDocument}
        extra={
          <div style={{ paddingTop: 10 }}>
            <span>
              支持上传jpg、png、pdf、jpeg格式，每个文件大小不能超过20M，最多支持5个
            </span>
            {templateFiles?.depositProofDocument && (
              <Button
                onClick={() =>
                  downloadFile(templateFiles?.depositProofDocument)
                }
                type='link'
                style={{ marginLeft: 16 }}
              >
                {getFileName(templateFiles?.depositProofDocument)}
              </Button>
            )}
          </div>
        }
        fieldProps={{
          ...useCustomUpload({
            maxCount: 5,
            maxSizeMB: 20,
            accept: ['.jpg', '.png', '.pdf', '.jpeg'],
            setUploadCount,
            extraParams: {
              dataRegistCode: uploadOnlyId,
              field: 'depositProofDocument'
            }
          })
        }}
      />
      <ProFormText
        name='depositDataPath'
        label='存证数据存放路径'
        normalize={normalizeText}
        rules={rules.storageData.depositDataPath}
        fieldProps={{
          maxLength: 200,
          showCount: true,
          placeholder: '请输入存证数据存放路径'
        }}
      />
    </>
  )
}
export default memo(StorageData)
