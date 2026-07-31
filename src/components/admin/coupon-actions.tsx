'use client'

import { useTransition } from 'react'
import { deleteCoupon, saveCoupon } from '@/actions'
import { AdminToggle, ConfirmDeleteButton } from './ui'
import type { Coupon } from '@/lib/types'

export function CouponActiveToggle({ coupon }: { coupon: Coupon }) {
  const [pending, startTransition] = useTransition()
  return (
    <AdminToggle
      checked={coupon.active}
      disabled={pending}
      onChange={(v) =>
        startTransition(async () => {
          await saveCoupon({
            id: coupon.id,
            code: coupon.code,
            type: coupon.type,
            value: Number(coupon.value),
            valid_until: coupon.valid_until,
            active: v,
          })
        })
      }
    />
  )
}

export function DeleteCouponButton({ id }: { id: string }) {
  return <ConfirmDeleteButton small onConfirm={() => deleteCoupon(id)} />
}
